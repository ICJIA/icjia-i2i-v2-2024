import { test, expect, type Page } from '@playwright/test';

// The hero is now the shared DetailHero component, used by /spotlights/,
// /announcements/ and /graduations/ alike — so these assertions cover all three.
//
// Two overlap regressions have happened in it, so both are pinned:
//
//  1. The tagline once carried margin-top: -30px, hand-tuned to cancel the
//     h1's bottom margin for a SINGLE-LINE title. Any org name long enough to
//     wrap dragged it up into the title's second line.
//  2. The v3 rebuild hangs the logo disc off the band's lower edge with a
//     negative margin; too little bottom padding on the band put it on top of
//     the tagline.
const LONG_TITLE = '/spotlights/true-believers-community-connections/';

async function boxes(page: Page) {
  return {
    title: await page.locator('.detail-hero__title').boundingBox(),
    tagline: await page.locator('.detail-hero__tagline').boundingBox(),
    logo: await page.locator('.detail-hero__logo').boundingBox(),
  };
}

test.describe('spotlight hero', () => {
  for (const width of [1280, 768, 375]) {
    test(`title, tagline and logo do not overlap at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(LONG_TITLE);

      const { title, tagline, logo } = await boxes(page);
      expect(title).not.toBeNull();
      expect(tagline).not.toBeNull();
      expect(logo).not.toBeNull();

      // Tagline starts at or below the title's bottom edge.
      expect(tagline!.y).toBeGreaterThanOrEqual(title!.y + title!.height - 1);
      // Logo starts at or below the tagline's bottom edge.
      expect(logo!.y).toBeGreaterThanOrEqual(tagline!.y + tagline!.height - 1);
    });
  }

  test('the title actually wraps at 375px, so the tests above are meaningful', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 900 });
    await page.goto(LONG_TITLE);
    const { height, lineHeight } = await page.locator('.detail-hero__title').evaluate((el) => {
      const cs = getComputedStyle(el);
      return {
        height: el.getBoundingClientRect().height,
        lineHeight: parseFloat(cs.lineHeight),
      };
    });
    expect(height).toBeGreaterThan(lineHeight * 1.5);
  });

  test('uses the v3 navy band, not the retired rust banner', async ({ page }) => {
    await page.goto(LONG_TITLE);
    const bg = await page
      .locator('.detail-hero__band')
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(bg).toBe('rgb(4, 31, 96)'); // --color-i2i-navy
  });

  test('the logo disc straddles the band edge without a white gap below it', async ({ page }) => {
    await page.goto('/spotlights/public-narrative/');
    const heroBg = await page
      .locator('.detail-hero')
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    // Cream, matching the page below — a white hero left a visible band.
    expect(heroBg).toBe('rgb(245, 231, 222)');

    const band = await page.locator('.detail-hero__band').boundingBox();
    const logo = await page.locator('.detail-hero__logo').boundingBox();
    // Straddling: starts above the band's bottom edge, ends below it.
    expect(logo!.y).toBeLessThan(band!.y + band!.height);
    expect(logo!.y + logo!.height).toBeGreaterThan(band!.y + band!.height);
  });

  test('body headings are not underlined by the permalink anchor', async ({ page }) => {
    await page.goto('/spotlights/public-narrative/');
    const deco = await page
      .locator('.detail-body h2 a')
      .first()
      .evaluate((el) => getComputedStyle(el).textDecorationLine);
    expect(deco).toBe('none');
  });
});

test.describe('detail pages', () => {
  // Removed at the user's request — the timestamp read as staleness
  // ("3 years ago") on pages whose content has not changed because it did not
  // need to.
  for (const path of [
    '/spotlights/public-narrative/',
    '/announcements/i2i-team-growth/',
    '/graduations/2023-i2i-graduation/',
  ]) {
    test(`${path} shows no "Page last updated" stamp`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByText(/page last updated/i)).toHaveCount(0);
    });
  }
});
