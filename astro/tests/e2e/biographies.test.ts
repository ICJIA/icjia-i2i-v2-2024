// Meet the Team and the biography pages — layout.
//
// Both came over from the live site with fixed-size cards. Every biography
// page capped its card at 650 px and hid the rest, so on a phone most long
// biographies stopped mid-sentence; and Meet the Team set three cards side by
// side from 768 px up, so each whole biography ran down a column a few words
// wide. Both were found in the screenshots of the IDS accessibility
// assessment (September 2026).

import { test, expect, type Page } from '@playwright/test';

const PHONE = { width: 412, height: 823 };
const DESKTOP = { width: 1072, height: 900 };

// Every biography page, as Meet the Team links to them.
async function biographyRoutes(page: Page) {
  await page.goto('/biographies/');
  return page
    .locator('a.bio-card')
    .evaluateAll((links) => links.map((a) => new URL((a as HTMLAnchorElement).href).pathname));
}

// How many pixels of an element's content its own box hides.
const hidden = (page: Page, selector: string) =>
  page.locator(selector).evaluateAll((els) => els.map((el) => el.scrollHeight - el.clientHeight));

test.describe('Biographies', () => {
  test('every biography page shows the whole biography on a phone', async ({ page }) => {
    await page.setViewportSize(PHONE);
    const routes = await biographyRoutes(page);
    expect(routes.length).toBeGreaterThanOrEqual(11);
    for (const route of routes) {
      await page.goto(route);
      const [clipped] = await hidden(page, '.bio-detail-card');
      expect(clipped, `${route}: pixels of the biography cut off`).toBeLessThanOrEqual(1);
    }
  });

  for (const [label, size] of [
    ['a desktop', DESKTOP],
    ['a phone', PHONE],
  ] as const) {
    test(`Meet the Team is one card per row on ${label}, each biography in full`, async ({ page }) => {
      await page.setViewportSize(size);
      await page.goto('/biographies/');
      const cards = await page.locator('a.bio-card').evaluateAll((els) =>
        els.map((el) => {
          const r = el.getBoundingClientRect();
          return { left: Math.round(r.left), top: Math.round(r.top), bottom: Math.round(r.bottom), width: Math.round(r.width) };
        }),
      );
      expect(cards.length).toBeGreaterThanOrEqual(11);
      for (let i = 1; i < cards.length; i++) {
        expect(cards[i]!.top, `card ${i + 1} starts below card ${i}`).toBeGreaterThanOrEqual(cards[i - 1]!.bottom);
        expect(cards[i]!.left, `card ${i + 1} lines up with card 1`).toBe(cards[0]!.left);
      }
      // Wide enough to read: the three-column cards were about 300 px wide.
      const minWidth = Math.min(size.width - 48, 560);
      for (const [i, c] of cards.entries()) expect(c.width, `card ${i + 1} width`).toBeGreaterThanOrEqual(minWidth);
      for (const [i, px] of (await hidden(page, 'a.bio-card')).entries()) {
        expect(px, `card ${i + 1}: pixels cut off`).toBeLessThanOrEqual(1);
      }
    });
  }

  // The site's section-divider rule under every h2 ran straight across each
  // card, between the person's name and their job title.
  test('no divider rule cuts across a card under the name', async ({ page }) => {
    await page.goto('/biographies/');
    const borders = await page
      .locator('.biography-card-title')
      .evaluateAll((els) => els.map((el) => getComputedStyle(el).borderBottomWidth));
    expect(borders.length).toBeGreaterThanOrEqual(11);
    expect(new Set(borders)).toEqual(new Set(['0px']));
  });
});
