import { test, expect } from '@playwright/test';

// The result cards are injected with innerHTML at runtime, so they never carry
// Astro's data-astro-cid scoping attribute. The card styles previously used
// scoped selectors and therefore never matched — results rendered as unstyled
// text. These assert the styling actually lands, not merely that the CSS exists.

test.describe('search results', () => {
  test('renders results as cards with the styling applied', async ({ page }) => {
    await page.goto('/search/');
    await page.getByLabel('Search query').fill('capacity');

    const card = page.locator('.search-result-card').first();
    await expect(card).toBeVisible();

    const style = await card.evaluate((el) => {
      const cs = getComputedStyle(el);
      return {
        background: cs.backgroundColor,
        radius: cs.borderTopLeftRadius,
        borderLeft: cs.borderLeftWidth,
      };
    });
    // If the scoped-selector bug came back, these would all be defaults.
    expect(style.background).toBe('rgb(255, 255, 255)');
    expect(style.radius).not.toBe('0px');
    expect(style.borderLeft).not.toBe('0px');
  });

  test('highlights the query term in the summary', async ({ page }) => {
    await page.goto('/search/');
    await page.getByLabel('Search query').fill('capacity');

    const marks = page.locator('mark.search-hit');
    expect(await marks.count()).toBeGreaterThan(0);
    await expect(marks.first()).toHaveText(/capacity/i);
  });

  test('the highlight is legible, not colour-only', async ({ page }) => {
    await page.goto('/search/');
    await page.getByLabel('Search query').fill('capacity');

    const style = await page.locator('mark.search-hit').first().evaluate((el) => {
      const cs = getComputedStyle(el);
      return { background: cs.backgroundColor, weight: cs.fontWeight };
    });
    // Brand pastel #ffde88; ink on it is 13.3:1.
    expect(style.background).toBe('rgb(255, 222, 136)');
    // Bold carries the same signal without relying on colour (WCAG 1.4.1).
    expect(Number(style.weight)).toBeGreaterThanOrEqual(700);
  });

  test('matches case-insensitively', async ({ page }) => {
    await page.goto('/search/');
    await page.getByLabel('Search query').fill('CAPACITY');
    const marks = page.locator('mark.search-hit');
    expect(await marks.count()).toBeGreaterThan(0);
  });

  test('highlights each term of a multi-word query', async ({ page }) => {
    await page.goto('/search/');
    await page.getByLabel('Search query').fill('capacity building');
    const texts = await page.locator('mark.search-hit').allTextContents();
    const lowered = texts.map((t) => t.toLowerCase());
    expect(lowered).toContain('capacity');
    expect(lowered).toContain('building');
  });

  // Highlighting builds HTML, so the escaping order has to be right: split on
  // the term first, escape each piece, then join our own <mark> tags in.
  test('does not execute markup from the query', async ({ page }) => {
    const dialogs: string[] = [];
    page.on('dialog', (d) => {
      dialogs.push(d.message());
      d.dismiss();
    });

    await page.goto('/search/');
    await page.getByLabel('Search query').fill('<img src=x onerror=alert(1)>');
    await page.waitForTimeout(400);

    expect(dialogs).toEqual([]);
    // No element may have been created from the query string.
    expect(await page.locator('#search-results img').count()).toBe(0);
  });

  test('a single character does not highlight everything', async ({ page }) => {
    await page.goto('/search/');
    // Terms under 2 characters are skipped — otherwise "a" paints the page.
    await page.getByLabel('Search query').fill('a');
    await page.waitForTimeout(300);
    expect(await page.locator('mark.search-hit').count()).toBe(0);
  });

  test('clearing the query removes the results', async ({ page }) => {
    await page.goto('/search/');
    const input = page.getByLabel('Search query');
    await input.fill('capacity');
    await expect(page.locator('.search-result-card').first()).toBeVisible();
    await input.fill('');
    await expect(page.locator('.search-result-card')).toHaveCount(0);
  });
});
