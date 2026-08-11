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

  test('the retired Grant Opportunities page no longer builds', async ({ page }) => {
    const res = await page.goto('/grant-opportunities/');
    // The 301 lives in netlify.toml and cannot run under `astro preview`; what
    // is verifiable here is that no stale page shadows the redirect.
    expect(res?.status()).toBe(404);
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
