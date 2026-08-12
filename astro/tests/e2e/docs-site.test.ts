// Implements tests/features/docs-site.feature. One test per scenario, titled
// with the scenario name verbatim — tests/unit/features.test.ts fails if a
// scenario has no test of the same name.
//
// These hit the LIVE site, which is deliberate: every fault this file guards
// against was a deploy-time property that a local build could not show. The
// missing Content-Security-Policy on "/" is the example — netlify.toml matched
// "/*.html", the landing page request path is "/", and the local `dist/` was
// perfectly correct throughout.
//
// The site is password-protected, and the password rotates every few days, so
// it is read from the environment and never stored:
//
//     DOCS_SITE_PASSWORD='...' pnpm exec playwright test docs-site
//
// Without it the whole file skips rather than failing, so a normal `pnpm
// test:e2e` is unaffected. Netlify's protection is a form POST that sets a
// cookie — not HTTP Basic, which returns 401 no matter what you send.
//
// Everything here is a read. The one POST is the login form.

import { test, expect, request as pwRequest, type APIRequestContext } from '@playwright/test';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const SITE = 'https://i2i-docs.netlify.app';
const BRANCH_SITE = 'https://v3--i2i-docs.netlify.app';
const REPORT = 'i2i-v3-progress-report-v1.1.html';

const password = process.env['DOCS_SITE_PASSWORD'];

const localReport = path.join(
  path.dirname(fileURLToPath(new URL('../../', import.meta.url))),
  'docs',
  'v3',
  REPORT,
);

test.describe('Publishing the progress report', () => {
  test.skip(!password, 'set DOCS_SITE_PASSWORD to run the live docs-site checks');
  // Live network, and the login round-trip costs a second.
  test.setTimeout(60_000);

  let ctx: APIRequestContext;

  /** Background: the site is deployed, and I have the site password. */
  test.beforeAll(async () => {
    ctx = await pwRequest.newContext({ baseURL: SITE });
    const login = await ctx.post('/', {
      form: { 'form-name': 'form 1', password: password! },
      maxRedirects: 0,
    });
    // 302 is the success path; the cookie rides in this context from here on.
    expect(
      [200, 302].includes(login.status()),
      `docs site login failed (HTTP ${login.status()}) — has the password rotated?`,
    ).toBe(true);

    const check = await ctx.get('/');
    expect(check.status(), 'logged in but still refused').toBe(200);
  });

  test.afterAll(async () => {
    await ctx?.dispose();
  });

  /** Whitespace-insensitive, because pandoc wraps lines and a line-oriented
   *  comparison reports differences that are not differences. */
  const flat = (s: string) => s.replace(/\s+/g, ' ').trim();

  test('The landing page serves the current report', async () => {
    const res = await ctx.get('/');
    expect(res.status()).toBe(200);
    const body = await res.text();

    expect(body).toContain('The New i2i Website');
    expect(body).toContain('Work diary');

    expect(
      existsSync(localReport),
      `${localReport} missing — build it with docs/v3/build-report.sh`,
    ).toBe(true);
    expect(flat(body)).toBe(flat(readFileSync(localReport, 'utf8')));
  });

  test('The report keeps a stable versioned address', async () => {
    const [landing, versioned] = await Promise.all([ctx.get('/'), ctx.get(`/${REPORT}`)]);
    expect(versioned.status()).toBe(200);
    expect(flat(await versioned.text())).toBe(flat(await landing.text()));
  });

  test('Internal working documents are never published', async () => {
    // The one that matters. MERGE-CHECKLIST.md names two state employees by
    // email address; publish.sh is an allowlist for that reason alone. If
    // someone turns it into a directory copy, this is what says so.
    const internal = [
      'MERGE-CHECKLIST.md',
      'report.css',
      'publish.sh',
      'build-report.sh',
      'netlify.toml',
    ];
    const statuses = await Promise.all(
      internal.map(async (f) => [f, (await ctx.get(`/${f}`)).status()] as const),
    );
    expect(statuses.filter(([, s]) => s !== 404)).toEqual([]);
  });

  test('No staff email address is reachable anywhere on the site', async () => {
    const body = await (await ctx.get('/')).text();

    // Prove we are looking at the report before concluding it is clean. An
    // empty or error body contains no email addresses either, and would pass
    // this test while telling us nothing.
    expect(body.length).toBeGreaterThan(100_000);
    expect(body).toContain('Work diary');

    const found = body.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) ?? [];
    expect(found).toEqual([]);
  });

  test('The site is closed to anyone without the password', async () => {
    // A fresh context: no cookie, exactly what a stranger with the URL gets.
    const anon = await pwRequest.newContext();
    try {
      const res = await anon.get(`${SITE}/`);
      expect(res.status()).toBe(401);
      expect(await res.text()).not.toContain('Work diary');
    } finally {
      await anon.dispose();
    }
  });

  test('The branch address is closed too', async () => {
    // Netlify scopes password protection per deploy context. Set to production
    // only, this address publishes the same report wide open — and it is the
    // one most likely to be pasted into a chat window.
    const anon = await pwRequest.newContext();
    try {
      expect((await anon.get(`${BRANCH_SITE}/`)).status()).toBe(401);
    } finally {
      await anon.dispose();
    }
  });

  test('Search engines are told not to index the report', async () => {
    const res = await ctx.get('/');
    expect(res.headers()['x-robots-tag']).toMatch(/noindex/i);
    // Also inside the document, so it survives being emailed or re-hosted
    // somewhere this header does not exist.
    expect(await res.text()).toMatch(
      /<meta name="robots" content="noindex, nofollow">/i,
    );
  });

  test('The landing page carries the same security headers as any other path', async () => {
    // The regression this file was written for: header rules were split into
    // "/*" and "/*.html", and the landing page request path is "/", so it
    // matched neither CSP nor X-Frame-Options while the versioned URL had both.
    const [landing, versioned] = await Promise.all([ctx.get('/'), ctx.get(`/${REPORT}`)]);

    for (const [label, res] of [
      ['/', landing],
      [`/${REPORT}`, versioned],
    ] as const) {
      const h = res.headers();
      expect(h['content-security-policy'], `${label} has no CSP`).toBeTruthy();
      expect(h['content-security-policy']).toContain("default-src 'none'");
      expect(h['x-frame-options'], `${label} has no X-Frame-Options`).toBe('DENY');
    }
    expect(landing.headers()['content-security-policy']).toBe(
      versioned.headers()['content-security-policy'],
    );
  });

  test("The report's pictures survive publishing", async () => {
    const body = await (await ctx.get('/')).text();
    const imgs = body.match(/<img\b[^>]*>/g) ?? [];
    expect(imgs.length).toBeGreaterThanOrEqual(5);

    // A picture of a URL that does not click is worse than no picture: it
    // looks like a button and does nothing.
    const unlinked = imgs.filter(
      (img) => !/<a\b[^>]*>\s*$/.test(body.slice(0, body.indexOf(img))),
    );
    expect(unlinked, 'a picture lost its link in publishing').toEqual([]);
  });

  test('The two site pictures each open their own site', async () => {
    // Left opens i2i.illinois.gov, right opens the draft. Swapped, the page
    // looks entirely correct while teaching the exact confusion the pair
    // exists to remove — clicking "the live website" would open the draft.
    const body = await (await ctx.get('/')).text();

    const hrefFor = (altFragment: string) => {
      const rx = new RegExp(`<a[^>]*href="([^"]+)"[^>]*>\\s*<img[^>]*${altFragment}[^>]*>`);
      return body.match(rx)?.[1];
    };

    expect(hrefFor('The live website'), 'live picture').toMatch(
      /^https:\/\/i2i\.illinois\.gov/,
    );
    expect(hrefFor('The draft, v3'), 'draft picture').toMatch(
      /^https:\/\/v3--i2i\.netlify\.app/,
    );
  });

  test('Links to the draft are visibly marked as the draft', async () => {
    // The draft looks finished. A reader who clicks through has nothing on the
    // page telling them it is not i2i.illinois.gov, so the marking has to
    // survive publishing — it comes from CSS, which is embedded at build time
    // and is therefore exactly the sort of thing that can go missing quietly.
    const body = await (await ctx.get('/')).text();
    expect(body).toMatch(/a\[href\^="https:\/\/v3--i2i\.netlify\.app"\]/);
    expect(body).toMatch(/content:\s*"draft"/);
    // The column headings over the two pictures. If these go, the reader has
    // two browser screenshots and no statement of which is which.
    expect(body, 'the report never labels which site is which').toContain(
      'The one people see now',
    );
    expect(body).toContain('The one we are working on');
  });
});
