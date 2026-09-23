// Photo gallery (MediaSlider) — keyboard and screen-reader behaviour.
//
// Every photo gallery on the site is this one component: graduations,
// spotlights, announcements and the archive. The way through it for anyone
// on a keyboard is two ordinary buttons under the large photo, Previous
// photo and Next photo: Tab to one and press Enter, as on any site, with no
// special keys to learn and nothing that depends on where focus started. A
// screen reader hears "Photo 4 of 9: <description>" after each press. The
// thumbnail strip stays for the mouse, and is also one Tab stop that answers
// the arrow keys (the WAI-ARIA tabs pattern) for those who know it.
//
// Why the buttons: the first keyboard version relied on the arrow keys and a
// legend saying "Tab to the photos". Tab starts from wherever focus happens
// to be, which after scrolling down with a mouse is the top of the page — the
// skip link — and Home/End scroll the page unless a thumbnail has focus.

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

  test('Tab goes strip, large photo, Previous, Next, then out', async ({ page }) => {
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
    await expect(page.getByRole('button', { name: 'Previous photo' })).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Next photo' })).toBeFocused();

    await page.keyboard.press('Tab');
    const stillInside = await page.evaluate(
      () => !!document.activeElement?.closest('.media-slider'),
    );
    expect(stillInside, 'the fifth Tab leaves the gallery').toBe(false);
  });

  test('Next and Previous step through the photos and say which one', async ({ page }) => {
    const next = page.getByRole('button', { name: 'Next photo' });
    const previous = page.getByRole('button', { name: 'Previous photo' });
    const announce = page.locator('.media-slider [data-announce]');
    await expect(announce).toHaveAttribute('aria-live', 'polite');

    await next.focus();
    await page.keyboard.press('Enter');
    expect(await selectedIndex(page)).toBe(1);
    await expect(next, 'focus stays on the button, so Enter can be pressed again').toBeFocused();
    await expect(page.locator('[data-counter]')).toHaveText('2');
    const second = (await tabs(page).nth(1).getAttribute('aria-label')) ?? '';
    await expect(announce).toHaveText(`Photo 2 of 9: ${second}`);

    await page.keyboard.press('Enter');
    expect(await selectedIndex(page)).toBe(2);

    await previous.focus();
    await page.keyboard.press('Enter');
    expect(await selectedIndex(page)).toBe(1);
  });

  test('Previous on the first photo goes to the last, and Next on the last to the first', async ({ page }) => {
    await page.getByRole('button', { name: 'Previous photo' }).click();
    expect(await selectedIndex(page)).toBe(8);
    await page.getByRole('button', { name: 'Next photo' }).click();
    expect(await selectedIndex(page)).toBe(0);
  });

  test('pressing Next keeps the page still and brings the thumbnail into view', async ({ page }) => {
    await page.setViewportSize({ width: 412, height: 823 });
    const next = page.getByRole('button', { name: 'Next photo' });
    await next.scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => window.scrollY);
    for (let i = 0; i < 6; i++) await next.press('Enter');
    expect(await page.evaluate(() => window.scrollY), 'the page scrolled').toBe(before);
    const visible = await page.evaluate(() => {
      const track = document.querySelector('.media-slider [role="tablist"]')!.getBoundingClientRect();
      const tab = document.querySelectorAll('.media-slider [role="tab"]')[6]!.getBoundingClientRect();
      return tab.left >= track.left - 1 && tab.right <= track.right + 1;
    });
    expect(visible, 'the 7th thumbnail is in view in the strip').toBe(true);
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

  test('a one-line legend names the buttons and the keys', async ({ page }) => {
    const legend = page.locator('.media-slider-legend');
    await expect(legend).toBeVisible();
    await expect(legend).toContainText(/Previous photo/);
    await expect(legend).toContainText(/Next photo/);
    for (const key of ['Tab', 'Enter']) {
      await expect(legend.locator('kbd', { hasText: key })).toBeVisible();
    }
    // It must not send people hunting from wherever focus happens to be.
    await expect(legend).not.toContainText(/Tab to the photos|Home|End/);
  });

  // The contents box sits top right but used to come AFTER the article in the
  // page code, so Tab ran down through the gallery and then jumped back up.
  test('the contents box comes before the article in the Tab order', async ({ page }) => {
    await page.setViewportSize({ width: 1350, height: 940 });
    await page.goto(GRADUATION);
    await page.locator('#main-content').focus();
    const order: string[] = [];
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab');
      order.push(
        await page.evaluate(() => {
          const a = document.activeElement as HTMLElement;
          if (a.closest('.toc')) return 'toc';
          if (a.closest('.media-slider')) return 'gallery';
          if (a.closest('article')) return 'article';
          return a.tagName.toLowerCase();
        }),
      );
    }
    const firstToc = order.indexOf('toc');
    expect(firstToc, `Tab order: ${order.join(' > ')}`).toBeGreaterThan(-1);
    expect(firstToc).toBeLessThan(order.indexOf('article'));
    expect(firstToc).toBeLessThan(order.indexOf('gallery'));
    expect(order.lastIndexOf('toc')).toBeLessThan(order.indexOf('gallery'));
  });

  test('clicking a thumbnail selects it and makes it the Tab stop', async ({ page }) => {
    await tabs(page).nth(6).click();
    expect(await selectedIndex(page)).toBe(6);
    await expect(tabs(page).nth(6)).toHaveAttribute('tabindex', '0');
    await expect(tabs(page).nth(0)).toHaveAttribute('tabindex', '-1');
  });
});
