// Implements tests/features/docs-site.feature. One test per scenario, titled
// with the scenario name verbatim — tests/unit/features.test.ts fails if a
// scenario has no test of the same name.
//
// These hit the LIVE site, which is deliberate: every fault this file guards
// against was a deploy-time property that a local build could not show. The
// missing Content-Security-Policy on "/" is the example — docs/v3/netlify.toml
// matched "/*.html", the landing page request path is "/", and the staged
// `_site/` was perfectly correct throughout. Another: the site's first CSP allowed inline
// styles only, which was right for a self-contained report and would have
// served the portal with no stylesheet and no fonts.
//
// The site is password-protected, and the password rotates every few days, so
// it is read from the environment and never stored:
//
//     DOCS_SITE_PASSWORD='...' pnpm test:docs
//
// Without it the whole file skips rather than failing, so a normal `pnpm
// test:e2e` is unaffected. Netlify's protection is a form POST that sets a
// cookie — not HTTP Basic, which returns 401 no matter what you send.
//
// Everything here is a read. The one POST is the login form.

import {
  test,
  expect,
  request as pwRequest,
  type APIRequestContext,
  type Browser,
} from '@playwright/test';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generate } from '../../docs-portal/build.mjs';

const SITE = 'https://i2i-docs.netlify.app';
const BRANCH_SITE = 'https://v3--i2i-docs.netlify.app';
const PORTAL = '/docs/v3/';
const REPORT = 'i2i-v3-progress-report-v1.1.html';
const REPORT_PATH = `${PORTAL}${REPORT}`;
const REPORTS = [
  REPORT,
  'IDS-accessibility-assessment-i2i-v3draft.html',
  'i2i-website-health-check.html',
];
/** Every page the portal generator writes, as it is served. */
const PAGES = ['/docs/', PORTAL, ...REPORTS.map((f) => PORTAL + f)];

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;

const docsDir = fileURLToPath(new URL('../../../docs/v3/', import.meta.url));

const password = process.env['DOCS_SITE_PASSWORD'];

/** Netlify's password form. 302 is the success path; the cookie rides in the
 *  context from then on. */
async function logIn(ctx: APIRequestContext) {
  const res = await ctx.post(`${SITE}/`, {
    form: { 'form-name': 'form 1', password: password! },
    maxRedirects: 0,
  });
  expect(
    [200, 302].includes(res.status()),
    `docs site login failed (HTTP ${res.status()}) — has the password rotated?`,
  ).toBe(true);
}

const sha = (b: Buffer | string) => createHash('sha256').update(b).digest('hex');

/** A browser page behind the password, for what only a browser can say: what
 *  the CSP blocks, and whether a picture actually decodes. */
async function loggedInPage(browser: Browser) {
  const context = await browser.newContext({ baseURL: SITE });
  await logIn(context.request);
  return { context, page: await context.newPage() };
}

test.describe('Publishing the reports behind the password', () => {
  test.skip(!password, 'set DOCS_SITE_PASSWORD to run the live docs-site checks');
  // Live network, and the login round-trip costs a second.
  test.setTimeout(90_000);

  let ctx: APIRequestContext;

  /** Background: the site is deployed, and I have the site password. */
  test.beforeAll(async () => {
    ctx = await pwRequest.newContext({ baseURL: SITE });
    await logIn(ctx);
    const check = await ctx.get(PORTAL);
    expect(check.status(), 'logged in but still refused').toBe(200);
  });

  test.afterAll(async () => {
    await ctx?.dispose();
  });

  test('The landing page opens the documentation portal', async () => {
    const res = await ctx.get('/');
    expect(res.status()).toBe(200);
    expect(new URL(res.url()).pathname).toBe(PORTAL);

    const body = await res.text();
    const cards = [...body.matchAll(/class="doc-card__title"[^>]*>([^<]+)</g)].map((m) => m[1]!.trim());
    expect(cards).toEqual([
      'What i2i Needs to Do',
      'Merge Checklist',
      'Progress Report',
      'IDS Accessibility Assessment',
      'Website Health Check',
    ]);
  });

  test('The portal is the one built from this repository', async () => {
    const built = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-site-'));
    try {
      generate({ outDir: built, ignoreContext: true, log: () => {} });
      const local = (route: string) => {
        const rel = route.slice('/docs/'.length);
        return path.join(built, rel === '' || rel.endsWith('/') ? `${rel}index.html` : rel);
      };
      for (const route of [...PAGES, '/docs/assets/portal.css']) {
        const res = await ctx.get(route);
        expect(res.status(), route).toBe(200);
        expect(
          sha(await res.body()),
          `${route} is not what this repository builds — is the deploy current? (Netlify keeps the last good deploy when a build fails.)`,
        ).toBe(sha(fs.readFileSync(local(route))));
      }
    } finally {
      fs.rmSync(built, { recursive: true, force: true });
    }
  });

  test("Old report addresses reach the portal's copy", async () => {
    const moved = [
      `/${REPORT}`,
      '/i2i-v3-progress-report-v1.1.docx',
      '/i2i-v3-progress-report-v1.1.llm.md',
      '/IDS-accessibility-assessment-i2i-v3draft.html',
      '/IDS-accessibility-assessment-i2i-v3draft.json',
      '/assets/audit/tables/all-tables.zip',
      '/assets/report/preview-strip.png',
    ];
    for (const old of moved) {
      const res = await ctx.get(old, { maxRedirects: 0 });
      expect(res.status(), old).toBe(301);
      const to = new URL(res.headers()['location'] ?? '', SITE).pathname;
      expect(to, old).toBe(`/docs/v3${old}`);
      expect((await ctx.get(to)).status(), to).toBe(200);
    }
  });

  test('The annotations document stays at the address the report links to', async () => {
    // i2i's own document, published only here, behind the password. The
    // report links to this address; the public portal leaves it out.
    const res = await ctx.get('/i2i-v3-website-annotations.docx');
    expect(res.status()).toBe(200);
    const source = path.join(docsDir, 'i2i v3 Website Annotations.docx');
    expect(sha(await res.body())).toBe(sha(fs.readFileSync(source)));
  });

  test('Internal working documents are never published', async () => {
    // The one that matters is security-review.md, which describes the site's
    // defences in detail; the portal publishes an allowlist for files like it.
    // (The merge checklist was the reason until 2026-09-24, when it was
    // published with every address taken out.) If someone turns the allowlist
    // into a directory copy, this is what says so. Both at the root, where
    // this site used to publish, and beside the reports.
    const internal = [
      'security-review.md',
      'CMS-ARCHIVE-FIELD.md',
      'report.css',
      'publish.sh',
      'build-report.sh',
      'build-audit.sh',
      'netlify.toml',
      'i2i%20v3%20Website%20Annotations.docx',
    ];
    const routes = internal.flatMap((f) => [`/${f}`, `${PORTAL}${f}`]);
    const statuses = await Promise.all(
      routes.map(async (r) => [r, (await ctx.get(r, { maxRedirects: 0 })).status()] as const),
    );
    expect(statuses.filter(([, s]) => s !== 404)).toEqual([]);
  });

  test('No staff email address is reachable anywhere on the site', async () => {
    // Every portal page, and every text file they link to: the downloads, the
    // Markdown and AI-ready editions, the data, the tables. Followed from the
    // pages rather than listed, so a file added later is covered too.
    const text = /\.(?:html|md|json|csv|txt)$/i;
    const seen = new Set<string>();
    const queue = [...PAGES, '/llms.txt'];
    const found: string[] = [];
    while (queue.length) {
      const route = queue.shift()!;
      if (seen.has(route)) continue;
      seen.add(route);
      const res = await ctx.get(route);
      expect(res.status(), route).toBe(200);
      const body = await res.text();
      for (const m of body.match(EMAIL) ?? []) found.push(`${route}: ${m}`);
      if (route === REPORT_PATH) {
        // Proof we are reading the report, not an error page: an empty body
        // contains no email addresses either.
        expect(body.length).toBeGreaterThan(100_000);
        expect(body).toContain('Work diary');
      }
      if (!route.endsWith('/') && !route.endsWith('.html')) continue;
      for (const [, href] of body.matchAll(/href="([^"#?]+)/g)) {
        const url = new URL(href!, SITE + route);
        if (url.origin !== SITE || !url.pathname.startsWith('/docs/')) continue;
        if (url.pathname.endsWith('/') || text.test(url.pathname)) queue.push(url.pathname);
      }
    }
    // The pages, the downloads and 24 tables at least — so a crawl that went
    // nowhere cannot pass.
    expect(seen.size).toBeGreaterThan(30);
    expect(found).toEqual([]);
  });

  test('The site is closed to anyone without the password', async () => {
    // A fresh context: no cookie, exactly what a stranger with the URL gets.
    const anon = await pwRequest.newContext();
    try {
      for (const route of ['/', REPORT_PATH, `/${REPORT}`]) {
        const res = await anon.get(SITE + route);
        expect(res.status(), route).toBe(401);
        const body = await res.text();
        expect(body, route).not.toContain('Work diary');
        expect(body, route).not.toContain('doc-card');
      }
    } finally {
      await anon.dispose();
    }
  });

  test('The branch address is closed too', async () => {
    // Netlify scopes password protection per deploy context. Set to production
    // only, this address publishes the same portal wide open — and it is the
    // one most likely to be pasted into a chat window.
    const anon = await pwRequest.newContext();
    try {
      expect((await anon.get(`${BRANCH_SITE}/`)).status()).toBe(401);
      expect((await anon.get(`${BRANCH_SITE}${REPORT_PATH}`)).status()).toBe(401);
    } finally {
      await anon.dispose();
    }
  });

  test('Search engines are told not to index the reports', async () => {
    for (const route of [PORTAL, REPORT_PATH, `${PORTAL}i2i-v3-progress-report-v1.1.docx`]) {
      const res = await ctx.get(route);
      expect(res.status(), route).toBe(200);
      expect(res.headers()['x-robots-tag'], route).toMatch(/noindex/i);
    }
    // Also inside every page, so it survives being saved or re-hosted
    // somewhere this header does not exist.
    for (const route of PAGES) {
      expect(await (await ctx.get(route)).text(), route).toMatch(
        /<meta name="robots" content="noindex, nofollow"\s*\/?>/i,
      );
    }
  });

  test('Every portal page carries the same security headers', async () => {
    // The regression this file was first written for: header rules were split
    // into "/*" and "/*.html", and the landing page request path is "/", so it
    // matched neither CSP nor X-Frame-Options while the report's own URL had
    // both.
    const policies = new Set<string>();
    for (const route of PAGES) {
      const h = (await ctx.get(route)).headers();
      const csp = h['content-security-policy'];
      expect(csp, `${route} has no CSP`).toBeTruthy();
      expect(csp).toContain("default-src 'none'");
      expect(h['x-frame-options'], `${route} has no X-Frame-Options`).toBe('DENY');
      policies.add(csp!);
    }
    expect([...policies], 'the pages disagree on the CSP').toHaveLength(1);
    // The portal's stylesheet and fonts are same-origin files.
    const [csp] = [...policies];
    expect(csp).toMatch(/style-src 'self'/);
    expect(csp).toMatch(/font-src 'self'/);
  });

  test('The portal renders in its own styles under that policy', async ({ browser }) => {
    // The headers above say what the policy is; only a browser says whether
    // the portal survives it. A blocked stylesheet leaves a white page of
    // Times New Roman and one line in the console.
    const { context, page } = await loggedInPage(browser);
    try {
      const problems: string[] = [];
      page.on('console', (m) => {
        if (m.type() === 'error') problems.push(m.text());
      });
      page.on('requestfailed', (r) => problems.push(`${r.url()}: ${r.failure()?.errorText}`));
      for (const route of [PORTAL, REPORT_PATH]) {
        await page.goto(route);
        const look = await page.evaluate(async () => {
          await document.fonts.ready;
          return {
            // The portal paints its dark background on <html>, not <body>.
            background: getComputedStyle(document.documentElement).backgroundColor,
            fonts: [...document.fonts]
              .filter((f) => f.status === 'loaded')
              .map((f) => f.family.replace(/["']/g, '')),
          };
        });
        expect(look.background, `${route}: the portal's dark theme is missing`).toBe('rgb(11, 21, 36)');
        expect(look.fonts, `${route}: no web font loaded`).toContain('Public Sans');
      }
      expect(problems).toEqual([]);
    } finally {
      await context.close();
    }
  });

  test("The report's pictures survive publishing", async ({ browser }) => {
    const body = await (await ctx.get(REPORT_PATH)).text();
    const imgs = body.match(/<img\b[^>]*>/g) ?? [];
    expect(imgs.length).toBeGreaterThanOrEqual(5);

    // A picture of a URL that does not click is worse than no picture: it
    // looks like a button and does nothing.
    const unlinked = imgs.filter(
      (img) => !/<a\b[^>]*>\s*$/.test(body.slice(0, body.indexOf(img))),
    );
    expect(unlinked, 'a picture lost its link in publishing').toEqual([]);

    // And each one shows. The report carries its pictures inside the page (as
    // data: addresses) and the portal adds its logo as a file, so the test is
    // the browser's, under the site's real policy: decoded, with a size.
    const { context, page } = await loggedInPage(browser);
    try {
      await page.goto(REPORT_PATH);
      const broken = await page.evaluate(() =>
        Promise.all(
          [...document.images].map(async (img) => {
            await img.decode().catch(() => {});
            return img.naturalWidth > 0 ? null : img.alt || img.currentSrc.slice(0, 80);
          }),
        ).then((all) => all.filter(Boolean)),
      );
      expect(broken, 'pictures that do not load').toEqual([]);
    } finally {
      await context.close();
    }
  });

  test('The two site pictures each open their own site', async () => {
    // Left opens i2i.illinois.gov, right opens the draft. Swapped, the page
    // looks entirely correct while teaching the exact confusion the pair
    // exists to remove — clicking "the live website" would open the draft.
    const body = await (await ctx.get(REPORT_PATH)).text();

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
    // survive publishing. It comes from the portal's stylesheet, which is
    // exactly the sort of thing that can go missing quietly.
    const body = await (await ctx.get(REPORT_PATH)).text();
    const sheet = body.match(/<link rel="stylesheet" href="([^"]+)"/)?.[1];
    expect(sheet, 'the report page links no stylesheet').toBeTruthy();
    const css = await (await ctx.get(new URL(sheet!, SITE + REPORT_PATH).toString())).text();
    expect(css).toMatch(/a\[href\^="https:\/\/v3--i2i\.netlify\.app"\]/);
    expect(css).toMatch(/content:\s*"draft"/);
    // The column headings over the two pictures. If these go, the reader has
    // two browser screenshots and no statement of which is which.
    expect(body, 'the report never labels which site is which').toContain(
      'The one people see now',
    );
    expect(body).toContain('The one we are working on');
  });
});
