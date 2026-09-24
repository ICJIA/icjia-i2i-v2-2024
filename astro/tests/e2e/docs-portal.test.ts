// Implements tests/features/docs-portal.feature. One test per scenario, titled
// with the scenario name verbatim — tests/unit/features.test.ts fails if a
// scenario has no test of the same name.
//
// The local scenarios run against the build `pnpm test:e2e` serves (the
// webServer in playwright.config.ts runs `pnpm build`, which generates the
// portal). The deployed ones need the network and the real deploys, so they
// skip unless PORTAL_LIVE=1; `pnpm test:portal` sets it.

import { test, expect, request as pwRequest } from '@playwright/test';

const PREVIEW = 'https://v3--i2i.netlify.app';
const LIVE_SITE = 'https://i2i.illinois.gov';

const REPORTS = [
  {
    card: 'What i2i Needs to Do',
    file: 'i2i-content-checklist.html',
    title: 'What i2i Needs to Do',
    word: 'i2i-content-checklist.docx',
  },
  {
    card: 'Merge Checklist',
    file: 'MERGE-CHECKLIST.html',
    title: 'Merge Checklist',
    word: 'MERGE-CHECKLIST.docx',
  },
  {
    card: 'Progress Report',
    file: 'i2i-v3-progress-report-v1.1.html',
    title: 'The New i2i Website — Progress Report',
    word: 'i2i-v3-progress-report-v1.1.docx',
  },
  {
    card: 'IDS Accessibility Assessment',
    file: 'IDS-accessibility-assessment-i2i-v3draft.html',
    title: 'IDS Accessibility Assessment — i2i v3 draft',
    word: 'IDS-accessibility-assessment-i2i-v3draft.docx',
  },
  {
    card: 'Website Health Check',
    file: 'i2i-website-health-check.html',
    title: 'i2i.illinois.gov — Website Health Check',
    word: 'i2i-website-health-check.docx',
  },
];

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

test.describe('The documentation portal — local build', () => {
  test('The portal home lists the v3 section', async ({ page }) => {
    await page.goto('/docs/');
    const card = page.locator('.doc-card', { hasText: 'i2i v3 website rebuild' });
    await expect(card).toHaveCount(1);
    await expect(card.locator('.doc-card__cta')).toHaveAttribute('href', '/docs/v3/');
  });

  test('The v3 landing page shows the five documents in reading order', async ({ page }) => {
    await page.goto('/docs/v3/');
    await expect(page.locator('.doc-card__title')).toHaveText(REPORTS.map((r) => r.card));
  });

  test('Each report opens inside the portal with its Word version', async ({ page }) => {
    for (const r of REPORTS) {
      await page.goto('/docs/v3/');
      await page.locator('.doc-card', { hasText: r.card }).locator('.doc-card__cta').click();
      await expect(page).toHaveURL(new RegExp(`/docs/v3/${escapeRegExp(r.file)}$`));
      await expect(page.locator('.breadcrumb__current')).toHaveText(r.card);
      await expect(page.locator('.prose-doc h1.title')).toHaveText(r.title);
      const download = page.locator('.download--docx');
      await expect(download).toHaveAttribute('href', r.word);
      const res = await page.request.get(new URL(r.word, page.url()).toString());
      expect(res.status(), r.word).toBe(200);
    }
  });

  test('Every download on a report page works', async ({ page }) => {
    for (const r of REPORTS) {
      await page.goto(`/docs/v3/${r.file}`);
      await expect(page.locator('.report__updated time')).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/);
      const hrefs = await page.locator('.downloads a').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
      // Every report offers at least Word, the AI-ready text and the Markdown.
      expect(hrefs.length, r.file).toBeGreaterThanOrEqual(3);
      for (const href of hrefs) {
        const res = await page.request.get(new URL(href, page.url()).toString());
        expect(res.status(), href).toBe(200);
      }
    }
  });

  test('Every section tile jumps to its section', async ({ page }) => {
    for (const r of REPORTS) {
      await page.goto(`/docs/v3/${r.file}`);
      const targets = await page.locator('#portal-contents a').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
      expect(targets.length, r.file).toBeGreaterThan(5);
      for (const hash of targets) {
        await expect(page.locator(`${hash}.section-heading`), hash).toHaveCount(1);
      }
      await expect(page.locator('.to-contents')).toHaveAttribute('href', '#portal-contents');
    }
  });

  test("The assessment's companion files are published beside it", async ({ page }) => {
    const assessment = REPORTS.find((r) => r.card === 'IDS Accessibility Assessment')!;
    await page.goto(`/docs/v3/${assessment.file}`);
    const hrefs = await page
      .locator('.prose-doc a[href]')
      .evaluateAll((links) =>
        links
          .map((a) => a.getAttribute('href') ?? '')
          .filter((h) => h !== '' && !/^(?:[a-z]+:|#|\/)/i.test(h)),
      );
    const files = [...new Set(hrefs)];
    // The gallery, the Markdown and LLM-ready editions, the JSON, 24 CSVs and
    // their zip. Checked first, so an empty list cannot pass by accident.
    expect(files.length).toBeGreaterThanOrEqual(28);
    for (const href of files) {
      const res = await page.request.get(new URL(href, page.url()).toString());
      expect(res.status(), href).toBe(200);
    }
  });

  test('Internal working documents are not published by the portal', async ({ request }) => {
    for (const file of [
      'CMS-ARCHIVE-FIELD.md',
      'publish.sh',
      'build-report.sh',
      'build-audit.sh',
      'report.css',
      'netlify.toml',
      'security-review.md',
      'i2i-v3-website-annotations.docx',
      'i2i%20v3%20Website%20Annotations.docx',
    ]) {
      const res = await request.get(`/docs/v3/${file}`);
      expect(res.status(), file).toBe(404);
    }
  });

  test('Every portal page fits a phone screen', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    for (const route of ['/docs/', '/docs/v3/', ...REPORTS.map((r) => `/docs/v3/${r.file}`)]) {
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, route).toBeLessThanOrEqual(0);
    }
  });
});

test.describe('The documentation portal — deployed', () => {
  test.skip(process.env['PORTAL_LIVE'] !== '1', 'set PORTAL_LIVE=1 (pnpm test:portal) to check the deployed portal');
  test.setTimeout(60_000);

  test('The deployed portal asks search engines not to index it', async () => {
    const ctx = await pwRequest.newContext();
    try {
      for (const route of ['/docs/', '/docs/v3/', `/docs/v3/${REPORTS[0]!.file}`, `/docs/v3/${REPORTS[1]!.word}`]) {
        const res = await ctx.get(PREVIEW + route);
        expect(res.status(), route).toBe(200);
        expect(res.headers()['x-robots-tag'], route).toBe('noindex, nofollow');
        expect(res.headers()['content-security-policy'], route).toContain("default-src 'self'");
      }
    } finally {
      await ctx.dispose();
    }
  });

  test('The portal never reaches the live site', async () => {
    const ctx = await pwRequest.newContext();
    try {
      const res = await ctx.get(`${LIVE_SITE}/docs/`, { maxRedirects: 0 });
      expect(res.status()).toBe(404);
    } finally {
      await ctx.dispose();
    }
  });
});
