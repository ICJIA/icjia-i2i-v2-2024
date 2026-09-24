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

// IDS's classification workbook (September 2026), /search/: "Test search with
// a screen reader; the results count needs a live region and the input needs
// a visible label." The label and the count's live region were in place. A
// screen reader then found every result link named by its full web address
// (the whole card was the link, address first), no list to count or move
// through, and the results themselves a second live region, read out again on
// every keystroke.
test.describe('search results, for a screen reader', () => {
  const search = async (page: import('@playwright/test').Page, term: string) => {
    await page.goto('/search/');
    await page.getByLabel('Search query').fill(term);
    await expect(page.locator('#search-status')).toHaveText(/\d+ search results? found/);
    return Number((await page.locator('#search-status').textContent())!.match(/\d+/)![0]);
  };

  test('the input has a visible label, and the count is a status message', async ({ page }) => {
    await page.goto('/search/');
    await expect(page.locator('label[for="search-input"]')).toBeVisible();
    await expect(page.getByRole('searchbox', { name: 'Search query' })).toBeVisible();
    await expect(page.getByRole('status')).toHaveAttribute('aria-live', 'polite');
  });

  test('results are a list, one item per result', async ({ page }) => {
    const n = await search(page, 'graduation');
    expect(n).toBeGreaterThan(1);
    await expect(page.locator('#search-results').getByRole('list')).toHaveCount(1);
    await expect(page.locator('#search-results').getByRole('listitem')).toHaveCount(n);
  });

  test('each result link is named by its title, not its web address', async ({ page }) => {
    const n = await search(page, 'graduation');
    const links = page.locator('#search-results').getByRole('link');
    await expect(links).toHaveCount(n);
    const names = (await links.allTextContents()).map((t) => t.replace(/\s+/g, ' ').trim());
    const titles = (await page.locator('#search-results .search-result-title').allTextContents()).map((t) =>
      t.replace(/\s+/g, ' ').trim(),
    );
    expect(names).toEqual(titles);
    expect(names.filter((name) => /https?:|\.gov/.test(name))).toEqual([]);
    // Each title is a heading, so a screen reader can move result to result.
    await expect(page.locator('#search-results').getByRole('heading', { level: 2 })).toHaveCount(n);
  });

  test('only the result count is announced, not the results themselves', async ({ page }) => {
    await search(page, 'graduation');
    const live = await page.locator('[aria-live]').evaluateAll((els) => els.map((e) => e.id));
    expect(live).toEqual(['search-status']);
  });

  test('the whole card still opens its result', async ({ page }) => {
    await search(page, 'graduation');
    const card = page.locator('#search-results .search-result-card').first();
    const href = (await card.getByRole('link').getAttribute('href'))!;
    // Where a person would click: on the summary text. The title link's
    // ::after covers the card, so the click lands on the link.
    const box = (await card.locator('.search-result-summary').boundingBox())!;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(page).toHaveURL(new RegExp(`${href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));
  });

  test('each result says what kind of page it is, in plain words', async ({ page }) => {
    await search(page, 'i2i');
    const kinds = new Set(
      (await page.locator('#search-results .search-result-type').allTextContents()).map((t) => t.trim()),
    );
    expect(kinds.size).toBeGreaterThan(1);
    for (const kind of kinds) {
      expect(['Page', 'Team member', 'Cohort spotlight', 'Announcement', 'Graduation']).toContain(kind);
    }
  });
});
