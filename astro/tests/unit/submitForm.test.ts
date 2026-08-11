// Unit tests for src/lib/submitForm.ts.
//
// The behavior under test is the one the previous Nuxt implementation got
// wrong (reference/nuxt-app/app/pages/email.vue:207-228): it swallowed both
// POST failures and reported success regardless, so a submitter could be told
// their message was sent when no email existed. Strapi failing is silent;
// mail failing is never silent.

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { submitForm, IS_TEST_MODE } from '~/lib/submitForm';

const STRAPI = 'https://i2i.icjia-api.cloud/api/forms';
// TEST MODE: while src/lib/submitForm.ts sets TEST_MODE_ROUTE, every form
// posts to /test rather than its real /internet/<route>. See the banner
// comment in that file and docs/v3/MERGE-CHECKLIST.md.
const MAIL = 'https://mail.icjia.cloud/test';
const REAL_CONTACT_ROUTE = 'https://mail.icjia.cloud/internet/i2i';

const baseOptions = {
  type: 'i2i Contact Form',
  fields: {
    subject: 'Hello',
    firstname: 'Jane',
    lastname: 'Doe',
    email: 'jane@example.org',
    phone: '555-0100',
    message: 'Hi there',
  },
  emailKey: 'email',
  subjectKey: 'subject',
  mailRoute: 'i2i',
};

function mockFetch(impl: (url: string) => Partial<Response>) {
  const spy = vi.fn(async (input: RequestInfo | URL) => {
    const url = typeof input === 'string' ? input : String(input);
    return impl(url) as Response;
  });
  vi.stubGlobal('fetch', spy);
  return spy;
}

// No fake timers here on purpose: AbortSignal.timeout() schedules on the real
// timer queue, and faking it makes these tests flaky for no benefit — the
// timeout case is exercised by throwing a TimeoutError directly.

// submitForm writes a receipt to the console on every submission, by design
// and in production too. Captured rather than left to print, or the suite
// output drowns in receipts and the deliberate console.error on the failure
// cases reads as a broken test.
let log: ReturnType<typeof vi.spyOn>;
let warn: ReturnType<typeof vi.spyOn>;
let error: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  log = vi.spyOn(console, 'log').mockImplementation(() => {});
  warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  error = vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

/** The details object is the last argument of whichever receipt was written. */
const detailsFrom = (spy: ReturnType<typeof vi.spyOn>, call = 0) =>
  spy.mock.calls[call]!.at(-1) as Record<string, unknown>;

describe('submitForm', () => {
  it('posts to Strapi then to the mail service, in that order', async () => {
    const calls: string[] = [];
    mockFetch((url) => {
      calls.push(url);
      return { ok: true, status: 200 };
    });

    const result = await submitForm(baseOptions);

    expect(calls).toEqual([STRAPI, MAIL]);
    expect(result).toEqual({ ok: true, archived: true });
  });

  it('wraps the Strapi body in the { data: { type, email, subject, form } } envelope', async () => {
    const spy = mockFetch(() => ({ ok: true, status: 200 }));

    await submitForm(baseOptions);

    const body = JSON.parse((spy.mock.calls[0]![1] as RequestInit).body as string);
    expect(body).toEqual({
      data: {
        type: 'i2i Contact Form',
        email: 'jane@example.org',
        subject: 'Hello',
        form: { ...baseOptions.fields, type: 'i2i Contact Form' },
      },
    });
  });

  it('posts the flat field object to the mail service', async () => {
    const spy = mockFetch(() => ({ ok: true, status: 200 }));

    await submitForm(baseOptions);

    const body = JSON.parse((spy.mock.calls[1]![1] as RequestInit).body as string);
    // Flat, because app.js renders one <li>key: value</li> per key.
    expect(body).toEqual({ ...baseOptions.fields, type: 'i2i Contact Form' });
  });

  // The core guarantee.
  it('reports failure when the mail POST returns non-ok', async () => {
    mockFetch((url) => (url === MAIL ? { ok: false, status: 500 } : { ok: true, status: 200 }));

    const result = await submitForm(baseOptions);

    expect(result).toEqual({ ok: false, reason: 'mail-failed' });
  });

  it('reports failure when the mail POST throws', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL) => {
        if (String(input) === MAIL) throw new TypeError('Failed to fetch');
        return { ok: true, status: 200 } as Response;
      }),
    );

    const result = await submitForm(baseOptions);

    expect(result).toEqual({ ok: false, reason: 'network' });
  });

  it('still succeeds when Strapi fails, and records that it did not archive', async () => {
    mockFetch((url) => (url === STRAPI ? { ok: false, status: 403 } : { ok: true, status: 200 }));

    const result = await submitForm(baseOptions);

    expect(result).toEqual({ ok: true, archived: false });
  });

  it('still sends the email when Strapi throws outright', async () => {
    const seen: string[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        seen.push(url);
        if (url === STRAPI) throw new TypeError('Failed to fetch');
        return { ok: true, status: 200 } as Response;
      }),
    );

    const result = await submitForm(baseOptions);

    expect(seen).toContain(MAIL);
    expect(result).toEqual({ ok: true, archived: false });
  });

  // These two pin TEST MODE. When TEST_MODE_ROUTE is set back to null before
  // v3 merges, they fail — which is the point: the switch cannot happen
  // silently. Swap the expectations to the REAL_* constants at that time.
  it('TEST MODE: every form is redirected to /test, whatever its route', async () => {
    const spy = mockFetch(() => ({ ok: true, status: 200 }));

    await submitForm(baseOptions);
    expect(spy.mock.calls[1]![0]).toBe(MAIL);

    await submitForm({ ...baseOptions, mailRoute: 'i2i-spotlight' });
    expect(spy.mock.calls[3]![0]).toBe(MAIL);
  });

  it('TEST MODE: no form reaches a real recipient route', async () => {
    const spy = mockFetch(() => ({ ok: true, status: 200 }));

    await submitForm(baseOptions);

    const urls = spy.mock.calls.map((c) => String(c[0]));
    expect(urls).not.toContain(REAL_CONTACT_ROUTE);
    expect(urls.some((u) => u.includes('/internet/'))).toBe(false);
  });

  it('passes an abort signal so a hung request cannot spin forever', async () => {
    const spy = mockFetch(() => ({ ok: true, status: 200 }));

    await submitForm(baseOptions);

    expect((spy.mock.calls[1]![1] as RequestInit).signal).toBeInstanceOf(AbortSignal);
  });

  // ------------------------------------------------------------------
  //  Console receipt
  // ------------------------------------------------------------------
  //
  // Enabled in production as well as dev on purpose: the on-page result is one
  // sentence, so without a receipt "I submitted it and heard nothing" cannot
  // be traced back to whether the mailer ever answered.

  it('logs a receipt confirming the email was sent', async () => {
    mockFetch(() => ({ ok: true, status: 200 }));

    await submitForm(baseOptions);

    expect(log).toHaveBeenCalledTimes(1);
    expect(String(log.mock.calls[0]![0])).toMatch(/email sent/i);
    expect(error).not.toHaveBeenCalled();
  });

  it('the receipt names the endpoint actually posted to, and the status', async () => {
    mockFetch(() => ({ ok: true, status: 200 }));

    await submitForm(baseOptions);

    const d = detailsFrom(log);
    expect(d['sentTo']).toBe(MAIL);
    expect(d['mailStatus']).toBe(200);
    expect(d['savedToStrapi']).toBe(true);
    expect(d['strapiStatus']).toBe(200);
    expect(d['form']).toBe('i2i Contact Form');
    expect(d['testMode']).toBe(IS_TEST_MODE);
    expect(typeof d['elapsedMs']).toBe('number');
    expect(String(d['at'])).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  it('the receipt lists field names so the shape of the submission is visible', async () => {
    mockFetch(() => ({ ok: true, status: 200 }));

    await submitForm(baseOptions);

    expect(detailsFrom(log)['fields']).toEqual([
      'subject',
      'firstname',
      'lastname',
      'email',
      'phone',
      'message',
      'type',
    ]);
  });

  // TEST MODE pins this half. At merge, TEST_MODE_ROUTE goes null and the
  // payload dump switches itself off with the on-page test-mode banner —
  // flip this expectation to `toBeUndefined()` then.
  it('TEST MODE: the receipt includes the full payload for inspection', async () => {
    mockFetch(() => ({ ok: true, status: 200 }));

    await submitForm(baseOptions);

    expect(detailsFrom(log)['payload']).toEqual({
      ...baseOptions.fields,
      type: 'i2i Contact Form',
    });
  });

  it('logs an error receipt, not a success one, when the mail POST fails', async () => {
    mockFetch((url) => (url === MAIL ? { ok: false, status: 502 } : { ok: true, status: 200 }));

    await submitForm(baseOptions);

    expect(log).not.toHaveBeenCalled();
    expect(error).toHaveBeenCalledTimes(1);
    expect(String(error.mock.calls[0]![0])).toMatch(/NOT sent/i);
    expect(detailsFrom(error)['mailStatus']).toBe(502);
  });

  it('records the error name when the mail POST throws', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL) => {
        if (String(input) === MAIL) throw new TypeError('Failed to fetch');
        return { ok: true, status: 200 } as Response;
      }),
    );

    await submitForm(baseOptions);

    expect(detailsFrom(error)['mailStatus']).toBe('TypeError');
  });

  it('warns separately when the email went out but the archive did not', async () => {
    mockFetch((url) => (url === STRAPI ? { ok: false, status: 403 } : { ok: true, status: 200 }));

    const result = await submitForm(baseOptions);

    // The visitor is still told it worked, because it did — but the console
    // records that no copy reached Strapi.
    expect(result).toEqual({ ok: true, archived: false });
    expect(log).toHaveBeenCalledTimes(1);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0]![0])).toMatch(/could not be saved/i);
    expect(detailsFrom(log)['strapiStatus']).toBe(403);
  });

  it('does not warn about the archive when everything worked', async () => {
    mockFetch(() => ({ ok: true, status: 200 }));

    await submitForm(baseOptions);

    expect(warn).not.toHaveBeenCalled();
  });

  it('reports a timeout distinctly from a network error', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL) => {
        if (String(input) === MAIL) {
          const err = new Error('The operation was aborted due to timeout');
          err.name = 'TimeoutError';
          throw err;
        }
        return { ok: true, status: 200 } as Response;
      }),
    );

    const result = await submitForm(baseOptions);

    expect(result).toEqual({ ok: false, reason: 'timeout' });
  });
});
