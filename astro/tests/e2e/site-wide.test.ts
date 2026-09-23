import { test, expect } from '@playwright/test';

// Broad coverage across every top-level route, including the four that had no
// direct e2e coverage at all (/announcements/, /graduations/, /privacy/,
// /resources/). These assert the properties that must hold on EVERY page, so a
// regression on a page nobody thought to test still gets caught.

const ROUTES = [
  '/',
  '/program-overview/',
  '/program-approach/',
  '/training-and-technical-assistance/',
  '/grant-opportunities/',
  '/cohorts/',
  '/resources/',
  '/announcements/',
  '/graduations/',
  '/spotlights/',
  '/biographies/',
  '/privacy/',
  '/contact/',
  '/spotlight-submission/',
  '/search/',
  '/archive/',
];

test.describe('every page', () => {
  for (const route of ROUTES) {
    test(`${route} loads, is titled, and has exactly one h1`, async ({ page }) => {
      const res = await page.goto(route);
      expect(res?.status(), `${route} did not return 200`).toBe(200);

      // A page title is what a screen reader announces first and what appears
      // in a browser tab and search result.
      const title = await page.title();
      expect(title.trim().length, `${route} has an empty <title>`).toBeGreaterThan(0);

      // Exactly one top-level heading: none leaves screen-reader users without
      // an anchor, more than one makes the page's subject ambiguous.
      await expect(page.locator('h1'), `${route} h1 count`).toHaveCount(1);
    });
  }

  for (const route of ROUTES) {
    test(`${route} has no horizontal overflow at 375px`, async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 800 });
      await page.goto(route);
      const overflows = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflows, `${route} scrolls sideways on a phone`).toBe(false);
    });
  }

  // Desktop too, which the 375px pass does not cover — different layout paths
  // break at different widths.
  //
  // NOT a guard on the full-bleed scrollbar problem, despite looking like one.
  // `width: 100vw` counts the scrollbar, so on a machine with classic (space-
  // taking) scrollbars the document ends up a scrollbar wider than the viewport.
  // Headless Chromium uses overlay scrollbars, so 100vw === clientWidth here and
  // these pass whether or not `.page-main` clips — verified by deleting the clip
  // and watching all three still go green. The real guard is the computed-style
  // test in the next describe block.
  for (const width of [1024, 1440, 1920]) {
    test(`no page overflows sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const offenders: string[] = [];
      for (const route of ROUTES) {
        await page.goto(route);
        const over = await page.evaluate(
          () =>
            document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        if (over > 0) offenders.push(`${route} (+${over}px)`);
      }
      expect(offenders).toEqual([]);
    });
  }
});

test.describe('full-bleed notices', () => {
  // These exist to be impossible to skim past, so "does it actually reach both
  // edges" is the property worth pinning — a notice that quietly reverts to the
  // text column still renders, still passes every other check, and stops doing
  // the one job it has.
  for (const route of ['/contact/', '/spotlight-submission/', '/cohorts/']) {
    test(`${route} shows a notice spanning the full viewport width`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(route);
      const box = await page.locator('.cn--bleed').first().evaluate((el) => {
        const r = el.getBoundingClientRect();
        return { left: Math.round(r.left), right: Math.round(r.right) };
      });
      const viewport = await page.evaluate(() => document.documentElement.clientWidth);
      expect(box.left, `${route} notice does not reach the left edge`).toBe(0);
      expect(box.right, `${route} notice does not reach the right edge`).toBe(viewport);
    });
  }

  test('main clips horizontally, so 100vw cannot add a scrollbar', async ({ page }) => {
    // A structural assertion on purpose. `width: 100vw` includes the scrollbar
    // width, so on any machine with classic scrollbars — most Windows desktops
    // — the full-bleed notices would push the document wider than the viewport
    // and give every page a horizontal scrollbar. `.page-main { overflow-x:
    // clip }` absorbs that.
    //
    // The symptom cannot be reproduced here: headless Chromium uses overlay
    // scrollbars, so the overflow tests above pass with the clip deleted. Until
    // this runs somewhere with real scrollbars, checking the declaration is
    // present is the only thing that actually notices its removal.
    //
    // `clip` rather than `hidden` matters too: hidden makes main a scroll
    // container and silently breaks `position: sticky` inside it.
    await page.goto('/');
    const overflowX = await page
      .locator('main.page-main')
      .evaluate((el) => getComputedStyle(el).overflowX);
    expect(overflowX).toBe('clip');
  });

  test('a notice nested inside a panel does not bleed out of it', async ({ page }) => {
    // The Cohort III roster note. A band bursting out of its own accordion
    // panel reads as a layout fault rather than as emphasis.
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/cohorts/');
    await page.locator('details.co-panel').nth(2).locator('summary').click();
    const nested = page.locator('details.co-panel').nth(2).locator('.cn');
    await expect(nested).toBeVisible();
    await expect(nested).not.toHaveClass(/cn--bleed/);
    const left = await nested.evaluate((el) => Math.round(el.getBoundingClientRect().left));
    expect(left).toBeGreaterThan(0);
  });
});

test.describe('every page: images and links', () => {
  for (const route of ROUTES) {
    test(`${route} images all have alt attributes`, async ({ page }) => {
      await page.goto(route);
      // Decorative images use alt="" — present but empty. A MISSING alt is the
      // failure, because a screen reader then reads out the filename.
      const missing = await page.locator('img:not([alt])').count();
      expect(missing, `${route} has images with no alt attribute`).toBe(0);
    });
  }

  for (const route of ROUTES) {
    test(`${route} has no absolute production URLs in image sources`, async ({ page }) => {
      await page.goto(route);
      // Absolute i2i.illinois.gov URLs are same-origin only on production; on a
      // preview deploy they are cross-origin and blocked. This is the bug that
      // broke every headshot-less bio.
      const absolute = await page
        .locator('img')
        .evaluateAll((imgs) =>
          imgs
            .map((i) => i.getAttribute('src') ?? '')
            .filter((s) => s.startsWith('https://i2i.illinois.gov')),
        );
      expect(absolute).toEqual([]);
    });
  }
});

test.describe('shared furniture', () => {
  test('the navigation is present and reaches the main sections', async ({ page }) => {
    await page.goto('/');
    for (const name of [/overview/i, /resources/i, /contact/i, /search/i]) {
      await expect(page.getByRole('link', { name }).first()).toBeVisible();
    }
  });

  test('a missing page returns a real 404, not a blank screen', async ({ page }) => {
    const res = await page.goto('/this-page-does-not-exist/');
    expect(res?.status()).toBe(404);
    await expect(page.locator('body')).not.toBeEmpty();
  });

  test('the Grant Opportunities page builds again', async ({ page }) => {
    // Retired as a 301 in v3, restored in Week 8 so it stays in the site map.
    const res = await page.goto('/grant-opportunities/');
    expect(res?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/grant opportunities/i);
  });

  test('the search index is published and populated', async ({ page }) => {
    const res = await page.goto('/searchIndex.json');
    expect(res?.status()).toBe(200);
    const body = await res!.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(20);
  });

  test('the sitemap is published', async ({ page }) => {
    const res = await page.goto('/sitemap-index.xml');
    expect(res?.status()).toBe(200);
  });
});
