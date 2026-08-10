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

export async function submitForm(options: SubmitOptions): Promise<SubmitResult> {
  const { type, fields, emailKey, subjectKey, mailRoute } = options;
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  const payload = { ...fields, type };

  // 1. Archive. Best-effort by design: losing the DB copy is not worth
  //    blocking the email or alarming the submitter.
  let archived = false;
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
  } catch {
    archived = false;
  }

  // 2. Send. This one is authoritative — if it fails the user is told.
  //    While TEST_MODE_ROUTE is set, every form is redirected to /test so no
  //    real recipient is mailed from the branch deploy.
  const path = TEST_MODE_ROUTE ? `/${TEST_MODE_ROUTE}` : `/internet/${mailRoute}`;
  try {
    const res = await fetch(`${MAIL_ORIGIN}${path}`, jsonPost(payload, timeoutMs));
    if (!res.ok) return { ok: false, reason: 'mail-failed' };
  } catch (err) {
    const name = err instanceof Error ? err.name : '';
    return { ok: false, reason: name === 'TimeoutError' ? 'timeout' : 'network' };
  }

  return { ok: true, archived };
}
