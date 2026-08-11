// Shared dual-POST submit path for i2i's public forms.
//
// Mirrors icjia-infonet-astro/src/pages/contact.astro, minus Alpine: a
// best-effort archive insert into Strapi, then the email send that actually
// determines whether the user is told it worked.
//
// The previous Nuxt implementation (reference/nuxt-app/app/pages/email.vue)
// wrapped both POSTs in try/catch blocks that swallowed the error, then set
// `successfullySubmitted = true` unconditionally — so a submitter could be
// told their message was sent when no email had been. That is the bug this
// module exists to make impossible; tests/unit/submitForm.test.ts pins it.
//
// Both endpoints are reached with fetch(), so both must appear in the
// `connect-src` CSP directive in netlify.toml — form-action does not govern
// fetch.

const STRAPI_ENDPOINT = 'https://i2i.icjia-api.cloud/api/forms';
const MAIL_ORIGIN = 'https://mail.icjia.cloud';
const DEFAULT_TIMEOUT_MS = 15_000;

// ===========================================================================
//  ⚠  TEST MODE — MUST BE SET TO `null` BEFORE v3 MERGES TO main  ⚠
// ===========================================================================
//
// While v3 is a branch deploy, every form posts to the mailer's /test route
// instead of its real one, so the team can exercise the forms end to end
// without emailing ICJIA staff. /test delivers to admin@icjia.cloud only,
// with no cc (icjia-nodemailer/app.js:35).
//
// Setting this to `null` restores the real per-form routes:
//   /contact/              -> /internet/i2i
//   /spotlight-submission/ -> /internet/i2i-spotlight
//
// This is the ONLY line that needs to change. tests/unit/submitForm.test.ts
// asserts the current mode, so flipping it turns the suite red until the
// expectation is updated too — deliberate, so it cannot be flipped silently.
//
// Tracked in docs/v3/MERGE-CHECKLIST.md.
const TEST_MODE_ROUTE: string | null = 'test';

/**
 * True while forms are redirected to the mailer's /test route. Imported by
 * SiteForm.astro so the page can say so out loud — a test-mode form that looks
 * identical to a live one is how a "we tested it" turns into "nobody ever got
 * the email".
 */
export const IS_TEST_MODE = TEST_MODE_ROUTE !== null;

export interface SubmitOptions {
  /** Human-readable form identifier, stored in Strapi and mailed as a field. */
  type: string;
  /**
   * Flat field map. Keys become the labels in the notification email, because
   * icjia-nodemailer renders one <li>key: value</li> per posted key.
   */
  fields: Record<string, string>;
  /**
   * Which key holds the submitter's address. Must contain "email" so the
   * mailer's findSubmitterEmail() picks it for Reply-To.
   */
  emailKey: string;
  /** Which key holds the subject line, surfaced as a Strapi column. */
  subjectKey: string;
  /** Path segment after /internet/ — e.g. 'i2i' or 'i2i-spotlight'. */
  mailRoute: string;
  timeoutMs?: number;
}

export type SubmitResult =
  | { ok: true; archived: boolean }
  | { ok: false; reason: 'mail-failed' | 'network' | 'timeout' };

const jsonPost = (body: unknown, timeoutMs: number): RequestInit => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
  // fetch() has no default timeout; without this a hung request leaves the
  // submit button disabled forever.
  signal: AbortSignal.timeout(timeoutMs),
});

// ---------------------------------------------------------------------------
//  Submission receipt
// ---------------------------------------------------------------------------
//
// Every submission writes one line to the browser console, in DEVELOPMENT AND
// IN PRODUCTION ALIKE. That is deliberate. These two forms are the only thing
// on the site that hands visitor data to outside services, and the on-page
// result is a single sentence — "Your form was successfully submitted!" — with
// no way to see what actually happened underneath. When someone reports "I
// filled it in and nobody replied", the first question is whether the browser
// ever got a 200 back from the mailer, and without this that is unanswerable.
//
// What it deliberately does NOT print is the message body. On the live site
// this runs in the visitor's own console, and echoing what they just typed is
// noise at best. The full payload is printed only while TEST_MODE_ROUTE is set
// — i.e. only on a branch deploy, where inspecting exactly what was sent is
// the entire point — so it switches itself off at merge along with the
// on-page test-mode banner.

const LOG_PREFIX = '[i2i form]';

interface Receipt {
  ok: boolean;
  /** Human-readable form identifier, e.g. 'i2i Contact Form'. */
  type: string;
  /** The mailer URL actually posted to, test route included. */
  endpoint: string;
  /** HTTP status from the mail POST, or the thrown error's name. */
  mail: number | string;
  /** HTTP status from the Strapi archive POST, or the thrown error's name. */
  archive: number | string;
  archived: boolean;
  startedAt: number;
  payload: Record<string, string>;
}

/** A thrown fetch surfaces as its error name — 'TimeoutError', 'TypeError'. */
const errorLabel = (err: unknown) =>
  err instanceof Error ? err.name || 'Error' : 'Error';

function logReceipt(r: Receipt): void {
  // Guard rather than assume: this module is imported by a bundled browser
  // script, but the tests import it under Node and a future SSR caller might
  // too. A missing console must never break a submission.
  if (typeof console === 'undefined') return;

  const details: Record<string, unknown> = {
    form: r.type,
    sentTo: r.endpoint,
    testMode: IS_TEST_MODE,
    mailStatus: r.mail,
    savedToStrapi: r.archived,
    strapiStatus: r.archive,
    elapsedMs: Date.now() - r.startedAt,
    at: new Date().toISOString(),
    // Names only, so the console shows the shape of what went out without
    // reprinting the visitor's own words back at them.
    fields: Object.keys(r.payload),
  };

  // On a branch deploy nobody real is being emailed, so show everything.
  if (IS_TEST_MODE) details['payload'] = r.payload;

  if (r.ok) {
    console.log(
      `%c${LOG_PREFIX} email sent ✓`,
      'color:#0a6b2e;font-weight:700',
      details,
    );
    if (!r.archived) {
      // Not a failure the visitor is told about — the email went out — but it
      // means this submission is missing from the Strapi archive.
      console.warn(
        `${LOG_PREFIX} email sent, but the copy could not be saved to Strapi`,
        { strapiStatus: r.archive },
      );
    }
  } else {
    console.error(
      `%c${LOG_PREFIX} email NOT sent ✗`,
      'color:#b3261e;font-weight:700',
      details,
    );
  }
}

export async function submitForm(options: SubmitOptions): Promise<SubmitResult> {
  const { type, fields, emailKey, subjectKey, mailRoute } = options;
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const startedAt = Date.now();

  const payload = { ...fields, type };

  // 1. Archive. Best-effort by design: losing the DB copy is not worth
  //    blocking the email or alarming the submitter.
  let archived = false;
  let archive: number | string;
  try {
    const res = await fetch(
      STRAPI_ENDPOINT,
      jsonPost(
        {
          data: {
            type,
            email: fields[emailKey] ?? '',
            subject: fields[subjectKey] ?? '',
            form: payload,
          },
        },
        timeoutMs,
      ),
    );
    archived = res.ok;
    archive = res.status;
  } catch (err) {
    archived = false;
    archive = errorLabel(err);
  }

  // 2. Send. This one is authoritative — if it fails the user is told.
  //    While TEST_MODE_ROUTE is set, every form is redirected to /test so no
  //    real recipient is mailed from the branch deploy.
  const path = TEST_MODE_ROUTE ? `/${TEST_MODE_ROUTE}` : `/internet/${mailRoute}`;
  const endpoint = `${MAIL_ORIGIN}${path}`;
  const receipt = { type, endpoint, archive, archived, startedAt, payload };

  try {
    const res = await fetch(endpoint, jsonPost(payload, timeoutMs));
    if (!res.ok) {
      logReceipt({ ...receipt, ok: false, mail: res.status });
      return { ok: false, reason: 'mail-failed' };
    }
    logReceipt({ ...receipt, ok: true, mail: res.status });
  } catch (err) {
    const name = errorLabel(err);
    logReceipt({ ...receipt, ok: false, mail: name });
    return { ok: false, reason: name === 'TimeoutError' ? 'timeout' : 'network' };
  }

  return { ok: true, archived };
}
