// E2E tests for the Fuse.js-backed /search page.
// Adapted from app/tests/e2e/search.test.js — selectors updated.

import { test, expect } from '@playwright/test';

test.describe('Search', () => {
  test('search input is present and labelled', async ({ page }) => {
    await page.goto('/search/');
    const input = page.locator('#search-input');
    await expect(input).toBeVisible();
    const label = page.locator('label[for="search-input"]');
    await expect(label).toHaveText(/Search query/i);
    await expect(label).toBeVisible();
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

  test('the form has a real submit button, and using it keeps the results', async ({ page }) => {
    // WCAG 3.2.2 / HTML_CodeSniffer H32: a form needs a submit control. Found
    // by the 2026-09-22 Pa11y run; the button re-runs the search in place.
    await page.goto('/search/');
    await expect(page.locator('#search-status')).toContainText(/Index ready/i, {
      timeout: 10_000,
    });
    await page.locator('#search-input').fill('program');
    await page.waitForTimeout(300);
    await expect(page.locator('#search-status')).toContainText(/\d+\s+search\s+result/);
    const submit = page.locator('#search-form button[type="submit"]');
    await expect(submit).toHaveText('Search');
    await submit.click();
    await page.waitForTimeout(300);
    // Still on the page (no reload, no query string) and the results are still there.
    await expect(page).toHaveURL(/\/search\/$/);
    await expect(page.locator('#search-status')).toContainText(/\d+\s+search\s+result/);
  });

  // On a slow connection someone can type before the index has downloaded.
  // The query must still be answered once it arrives; it used to wait for
  // another keystroke (found running the suite against the deployed draft).
  test('a query typed before the index has loaded is answered when it arrives', async ({ page }) => {
    await page.route('**/searchIndex.json', async (route) => {
      await new Promise((r) => setTimeout(r, 1500));
      await route.continue();
    });
    await page.goto('/search/');
    await page.locator('#search-input').fill('capacity');
    await expect(page.locator('#search-status')).toHaveText(/\d+ search results? found/, { timeout: 10_000 });
    await expect(page.locator('#search-results .search-result-card').first()).toBeVisible();
  });

  test('status region uses aria-live', async ({ page }) => {
    await page.goto('/search/');
    const status = page.locator('#search-status');
    await expect(status).toHaveAttribute('aria-live', 'polite');
    await expect(status).toHaveAttribute('role', 'status');
  });
});

// What search FINDS — body-text coverage, precision, typo tolerance, excerpts —
// now lives in tests/e2e/search-scenarios.test.ts, one test per scenario in
// tests/features/search.feature.
//
// What stays here is the page's own mechanics: the input, the clear button, the
// live region. Real behaviour, but not the kind anyone writes a scenario about.
