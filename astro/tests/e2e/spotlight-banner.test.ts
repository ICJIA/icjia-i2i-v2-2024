import { test, expect } from '@playwright/test';

// The banner tagline used to carry margin-top: -30px, hand-tuned to cancel the
// h1's bottom margin for a single-line title. Any org name long enough to wrap
// dragged the tagline up into the title's second line. These assert the two
// never overlap — including at narrow widths, where even short titles wrap.
const LONG_TITLE = '/spotlights/true-believers-community-connections/';

async function boxes(page) {
  const title = await page.locator('h1').first().boundingBox();
  const tagline = await page.locator('h1 ~ div').first().boundingBox();
  return { title, tagline };
}

test.describe('spotlight banner', () => {
  for (const width of [1280, 768, 375]) {
    test(`title and tagline do not overlap at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(LONG_TITLE);

      const { title, tagline } = await boxes(page);
      expect(title).not.toBeNull();
      expect(tagline).not.toBeNull();

      // The tagline's top edge must sit at or below the title's bottom edge.
      expect(tagline!.y).toBeGreaterThanOrEqual(title!.y + title!.height - 1);
    });
  }

  test('the title actually wraps at 375px, so the test above is meaningful', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 900 });
    await page.goto(LONG_TITLE);
    const h1 = page.locator('h1').first();
    const { height, lineHeight } = await h1.evaluate((el) => {
      const cs = getComputedStyle(el);
      return {
        height: el.getBoundingClientRect().height,
        lineHeight: parseFloat(cs.lineHeight),
      };
    });
    // More than one line tall — otherwise the overlap case is never exercised.
    expect(height).toBeGreaterThan(lineHeight * 1.5);
  });
});
