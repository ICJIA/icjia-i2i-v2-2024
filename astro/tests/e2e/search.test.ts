// E2E tests for the Fuse.js-backed /search page.
// Adapted from app/tests/e2e/search.test.js — selectors updated.

import { test, expect } from '@playwright/test';

test.describe('Search', () => {
  test('search input is present and labelled', async ({ page }) => {
    await page.goto('/search/');
    const input = page.locator('#search-input');
    await expect(input).toBeVisible();
    await expect(input).toHaveAttribute('aria-label', /Search query/i);
  });

  test('typing returns at least one result', async ({ page }) => {
    await page.goto('/search/');
    // Wait for search index to load (status text changes).
    await expect(page.locator('#search-status')).toContainText(/Index ready/i, {
      timeout: 10_000,
    });
    await page.locator('#search-input').fill('program');
    // Allow Fuse to compute results.
    await page.waitForTimeout(300);
    const status = page.locator('#search-status');
    const text = (await status.textContent()) || '';
    const match = text.match(/(\d+)\s+search\s+result/);
    expect(match).not.toBeNull();
    expect(parseInt(match![1] ?? '0', 10)).toBeGreaterThan(0);
  });

  test('clear button resets the search', async ({ page }) => {
    await page.goto('/search/');
    await expect(page.locator('#search-status')).toContainText(/Index ready/i, {
      timeout: 10_000,
    });
    await page.locator('#search-input').fill('program');
    await page.waitForTimeout(300);
    await page.locator('#search-clear').click();
    await expect(page.locator('#search-input')).toHaveValue('');
    await expect(page.locator('#search-empty')).toBeVisible();
  });

  test('status region uses aria-live', async ({ page }) => {
    await page.goto('/search/');
    const status = page.locator('#search-status');
    await expect(status).toHaveAttribute('aria-live', 'polite');
    await expect(status).toHaveAttribute('role', 'status');
  });
});

// Words written on a page make that page findable — the property site search
// exists to have, and the one it did not have.
//
// These run in a real browser against real Fuse because the failure lived
// there, not in the data: searchIndex.json already contained "Delrice" while
// the page stayed unfindable, because Fuse's default location scoring drops a
// match more than `distance` characters into a field regardless of how exact
// it is. A test that only inspected the index would have passed throughout.
test.describe('search covers page body text', () => {
  const ready = async (page: import('@playwright/test').Page) => {
    await page.goto('/search/');
    await expect(page.locator('#search-status')).toContainText(/Index ready/i, {
      timeout: 10_000,
    });
  };

  const hrefsFor = async (page: import('@playwright/test').Page, term: string) => {
    await page.locator('#search-input').fill(term);
    await page.waitForTimeout(400);
    return page.locator('#search-results a').evaluateAll((links) =>
      links.map((a) => a.getAttribute('href') ?? ''),
    );
  };

  // Each term appears only in the body copy of a hand-coded .astro page —
  // never in its title, summary or hand-typed keywords.
  const cases: Array<[string, string]> = [
    ['Delrice', '/program-overview/'],
    ['Bella Ease', '/cohorts/'],
    ['Kidz Express', '/cohorts/'],
    ['Moran Center', '/cohorts/'],
  ];

  for (const [term, route] of cases) {
    test(`"${term}" finds ${route}`, async ({ page }) => {
      await ready(page);
      expect(await hrefsFor(page, term)).toContain(route);
    });
  }

  test('temporary "content needed" panels do not make a page findable', async ({ page }) => {
    // These panels are scaffolding and delete themselves as content arrives.
    // If they were indexed, /cohorts/ would rank for a phrase that is about to
    // stop existing — and 34 copies of "Logo needed" would outweigh the 43
    // organization names that are the reason to search that page at all.
    await ready(page);
    expect(await hrefsFor(page, 'Logo needed')).not.toContain('/cohorts/');
  });
});

// Precision. Fuzzy matching earns its keep on typos and loses it the moment a
// result has nothing to do with the query — at threshold 0.4 "graduation"
// returned 31 of 35 pages and "delrice" returned a page not containing the
// string at all, which is indistinguishable from a broken search.
test.describe('search precision', () => {
  const ready = async (page: import('@playwright/test').Page) => {
    await page.goto('/search/');
    await expect(page.locator('#search-status')).toContainText(/Index ready/i, {
      timeout: 10_000,
    });
  };

  const search = async (page: import('@playwright/test').Page, term: string) => {
    await page.locator('#search-input').fill(term);
    await page.waitForTimeout(400);
    return page.locator('#search-results a.search-result-card').evaluateAll((cards) =>
      cards.map((c) => c.getAttribute('href') ?? ''),
    );
  };

  test('a term absent from a page does not return that page', async ({ page }) => {
    await ready(page);
    // /training-and-technical-assistance/ contains no form of "delrice".
    expect(await search(page, 'delrice')).not.toContain('/training-and-technical-assistance/');
  });

  test('a common word does not return nearly every page', async ({ page }) => {
    await ready(page);
    const hits = await search(page, 'graduation');
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.length).toBeLessThanOrEqual(10);
  });

  // The point of fuzzy search. If tightening the threshold ever kills these,
  // it has been tightened too far.
  for (const [typo, route] of [
    ['delrise', '/program-overview/'],
    ['graduaton', '/graduations/'],
    ['parlour', '/program-approach/'],
  ] as Array<[string, string]>) {
    test(`the typo "${typo}" still finds ${route}`, async ({ page }) => {
      await ready(page);
      expect(await search(page, typo)).toContain(route);
    });
  }

  test('a result shows the text that matched, not just a fixed summary', async ({ page }) => {
    // The homepage matches "Delrice" deep in its body. Its summary does not
    // mention her, so a card showing only the summary reads as a result with
    // no business being there — which is exactly how this was reported.
    await ready(page);
    await page.locator('#search-input').fill('Delrice');
    await page.waitForTimeout(400);
    const home = page.locator('#search-results a.search-result-card[href="/"]');
    await expect(home).toBeVisible();
    await expect(home.locator('mark')).toContainText(/delrice/i);
  });
});
