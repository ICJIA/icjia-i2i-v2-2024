// Photo gallery (MediaSlider) — keyboard and screen-reader behaviour.
//
// Every photo gallery on the site is this one component: graduations,
// spotlights, announcements and the archive. It follows the WAI-ARIA tabs
// pattern: the thumbnail strip is ONE Tab stop, the arrow keys move focus
// and the photo on show together, and the large photo is the panel the
// thumbnails control. Before this, a 9-photo gallery cost 12 Tab presses and
// the arrow keys moved the photo without moving focus.

import { test, expect, type Page } from '@playwright/test';

const GRADUATION = '/graduations/2023-i2i-graduation/';

const tabs = (page: Page) => page.locator('.media-slider [role="tab"]');
const selectedIndex = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('.media-slider [role="tab"]')].findIndex(
      (t) => t.getAttribute('aria-selected') === 'true',
    ),
  );
const focusedIndex = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('.media-slider [role="tab"]')].indexOf(
      document.activeElement as Element,
    ),
  );

test.describe('Photo gallery keyboard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(GRADUATION);
    await expect(tabs(page)).toHaveCount(9);
  });

  test('the thumbnail strip is one Tab stop, then the large photo, then out', async ({ page }) => {
    // Start from the last focusable element before the gallery.
    await page.locator('.media-slider').evaluate((el) => {
      const probe = document.createElement('button');
      probe.textContent = 'probe';
      probe.id = 'gallery-probe';
      el.before(probe);
    });
    await page.focus('#gallery-probe');

    await page.keyboard.press('Tab');
    expect(await focusedIndex(page), 'first Tab lands on the selected thumbnail').toBe(0);

    await page.keyboard.press('Tab');
    await expect(page.locator('.media-slider [role="tabpanel"]')).toBeFocused();

    await page.keyboard.press('Tab');
    const stillInside = await page.evaluate(
      () => !!document.activeElement?.closest('.media-slider'),
    );
    expect(stillInside, 'third Tab leaves the gallery').toBe(false);
  });

  test('arrow keys move focus and the photo together', async ({ page }) => {
    await tabs(page).nth(3).click();
    await page.keyboard.press('ArrowRight');
    expect(await focusedIndex(page)).toBe(4);
    expect(await selectedIndex(page)).toBe(4);
    await expect(page.locator('[data-counter]')).toHaveText('5');

    await page.keyboard.press('ArrowLeft');
    expect(await focusedIndex(page)).toBe(3);
    expect(await selectedIndex(page)).toBe(3);
  });

  test('the large photo is the one the selected thumbnail names', async ({ page }) => {
    await tabs(page).first().focus();
    await page.keyboard.press('ArrowRight');
    const tabName = (await tabs(page).nth(1).getAttribute('aria-label')) ?? '';
    expect(tabName.length).toBeGreaterThan(0);
    const fullAlt = (await page.locator('.media-slider img[data-full]').getAttribute('alt')) ?? '';
    expect(fullAlt).toContain(tabName);
    await expect(page.locator('.media-slider [role="tabpanel"]')).toHaveAttribute(
      'aria-labelledby',
      (await tabs(page).nth(1).getAttribute('id'))!,
    );
  });

  test('Home and End jump to the first and last photo; the arrows wrap', async ({ page }) => {
    await tabs(page).first().focus();
    await page.keyboard.press('End');
    expect(await focusedIndex(page)).toBe(8);
    expect(await selectedIndex(page)).toBe(8);

    await page.keyboard.press('ArrowRight');
    expect(await selectedIndex(page), '→ on the last wraps to the first').toBe(0);

    await page.keyboard.press('ArrowLeft');
    expect(await selectedIndex(page), '← on the first wraps to the last').toBe(8);

    await page.keyboard.press('Home');
    expect(await focusedIndex(page)).toBe(0);
    expect(await selectedIndex(page)).toBe(0);
  });

  test('on a phone, the thumbnail you arrow to scrolls into view', async ({ page }) => {
    await page.setViewportSize({ width: 412, height: 823 });
    await tabs(page).first().focus();
    await page.keyboard.press('End');
    const visible = await page.evaluate(() => {
      const track = document.querySelector('.media-slider [role="tablist"]')!.getBoundingClientRect();
      const tab = document.querySelectorAll('.media-slider [role="tab"]')[8]!.getBoundingClientRect();
      return tab.left >= track.left - 1 && tab.right <= track.right + 1;
    });
    expect(visible).toBe(true);
  });

  test('the scroll arrows are mouse helpers, not Tab stops', async ({ page }) => {
    for (const arrow of await page.locator('.media-slider .thumbs-arrow').all()) {
      await expect(arrow).toHaveAttribute('tabindex', '-1');
    }
  });

  test('a visible legend explains the keys, and the strip points to it', async ({ page }) => {
    const legend = page.locator('.media-slider-legend');
    await expect(legend).toBeVisible();
    for (const key of ['Tab', '←', '→', 'Home', 'End']) {
      await expect(legend.locator('kbd', { hasText: key }).first()).toBeVisible();
    }
    const legendId = await legend.getAttribute('id');
    expect(legendId).toBeTruthy();
    await expect(page.locator('.media-slider [role="tablist"]')).toHaveAttribute(
      'aria-describedby',
      legendId!,
    );
  });

  test('clicking a thumbnail selects it and makes it the Tab stop', async ({ page }) => {
    await tabs(page).nth(6).click();
    expect(await selectedIndex(page)).toBe(6);
    await expect(tabs(page).nth(6)).toHaveAttribute('tabindex', '0');
    await expect(tabs(page).nth(0)).toHaveAttribute('tabindex', '-1');
  });
});
