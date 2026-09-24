// Photo gallery (MediaSlider) — keyboard and screen-reader behaviour.
//
// Every photo gallery on the site is this one component: graduations,
// spotlights, announcements and the archive. The keyboard way through it is
// the two arrow keys, and nothing else: once the photo is on screen, ← and →
// change it, wherever focus happens to be, and the first press puts focus on
// the photo that is showing — so no Tab is needed to get there, and a Tab
// afterwards carries on from the gallery, not from the top of the page. A
// screen reader hears "Photo 4 of 8: <description>" after each change.
//
// The gallery is ONE Tab stop, for people who move around with Tab: the
// thumbnail of the photo on show (the WAI-ARIA tabs pattern — ←/→ and
// Home/End work there too). Previous photo, Next photo and the thumbnails
// stay for the mouse, touch and screen readers, outside the Tab order.
//
// Why: the second version told people to "Tab to Previous photo or Next
// photo". Tab starts from wherever focus happens to be, which after scrolling
// down with a mouse is the top of the page — the skip links — so the
// instructions sent people back to the top instead of to the gallery.

import { test, expect, type Page } from '@playwright/test';

// A nine-photo gallery. The 2023 graduation, which the tests used first, was
// archived on September 24, 2026 and now shows an archived notice instead.
const GALLERY_PAGE = '/spotlights/true-believers-community-connections/';
const PHOTOS = 8;
const LAST = PHOTOS - 1;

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
    await page.goto(GALLERY_PAGE);
    await expect(tabs(page)).toHaveCount(PHOTOS);
  });

  // Put the large photo on screen the way a mouse wheel would: nothing is
  // clicked and nothing gets focus.
  async function photoOnScreen(page: Page) {
    await page.locator('.media-slider [role="tabpanel"]').evaluate((el) =>
      el.scrollIntoView({ block: 'center', behavior: 'instant' }),
    );
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);
  }

  test('with the photo on screen, → shows the next photo and puts focus on it — no Tab first', async ({ page }) => {
    await photoOnScreen(page);
    const before = await page.evaluate(() => window.scrollY);
    const panel = page.locator('.media-slider [role="tabpanel"]');

    await page.keyboard.press('ArrowRight');
    expect(await selectedIndex(page)).toBe(1);
    await expect(panel, 'focus lands on the photo that is showing').toBeFocused();
    expect(await panel.evaluate((el) => el.matches(':focus-visible')), 'with a visible focus ring').toBe(true);
    expect(await page.evaluate(() => window.scrollY), 'the page stays where it was').toBe(before);
  });

  test('← on the first photo, from anywhere on screen, shows the last', async ({ page }) => {
    await photoOnScreen(page);
    await page.keyboard.press('ArrowLeft');
    expect(await selectedIndex(page)).toBe(LAST);
    await expect(page.locator('.media-slider [role="tabpanel"]')).toBeFocused();
  });

  test('once focus is on the photo, the arrows carry on and say each photo aloud', async ({ page }) => {
    await photoOnScreen(page);
    const panel = page.locator('.media-slider [role="tabpanel"]');
    const announce = page.locator('.media-slider [data-announce]');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    expect(await selectedIndex(page)).toBe(2);
    await expect(panel).toBeFocused();
    const third = (await tabs(page).nth(2).getAttribute('aria-label')) ?? '';
    await expect(announce).toHaveText(`Photo 3 of ${PHOTOS}: ${third}`);
    await expect(panel, 'the photo is named by the thumbnail on show').toHaveAttribute(
      'aria-labelledby',
      (await tabs(page).nth(2).getAttribute('id'))!,
    );
    await page.keyboard.press('ArrowLeft');
    expect(await selectedIndex(page)).toBe(1);
    await expect(page.locator('[data-counter]')).toHaveText('2');
  });

  test('the arrow keys leave the page alone while the photo is off screen', async ({ page }) => {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    const offScreen = await page
      .locator('.media-slider [role="tabpanel"]')
      .evaluate((el) => el.getBoundingClientRect().top >= window.innerHeight);
    expect(offScreen, 'precondition: the photo starts below the fold').toBe(true);
    await page.keyboard.press('ArrowRight');
    expect(await selectedIndex(page)).toBe(0);
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);
  });

  test('arrow keys pressed in a text box stay in the text box', async ({ page }) => {
    await page.locator('.media-slider').evaluate((el) => {
      const box = document.createElement('input');
      box.id = 'gallery-probe-input';
      box.setAttribute('aria-label', 'probe');
      el.before(box);
    });
    await photoOnScreen(page);
    const box = page.locator('#gallery-probe-input');
    await box.focus();
    await box.fill('ab');
    await page.keyboard.press('ArrowLeft');
    expect(await selectedIndex(page)).toBe(0);
    await expect(box).toBeFocused();
    expect(await box.evaluate((el: HTMLInputElement) => el.selectionStart)).toBe(1);
  });

  test('the gallery is one Tab stop: in at the thumbnail on show, out on the next Tab', async ({ page }) => {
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
    const stillInside = await page.evaluate(
      () => !!document.activeElement?.closest('.media-slider'),
    );
    expect(stillInside, 'the second Tab leaves the gallery').toBe(false);
  });

  test('after the arrows, Tab carries on from the gallery — not from the top of the page', async ({ page }) => {
    await photoOnScreen(page);
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Tab');
    const where = await page.evaluate(() => {
      const a = document.activeElement!;
      const gallery = document.querySelector('.media-slider')!;
      return {
        inGallery: !!a.closest('.media-slider'),
        skipLink: a.classList.contains('skip-link'),
        after: !!(gallery.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_FOLLOWING),
      };
    });
    expect(where).toEqual({ inGallery: false, skipLink: false, after: true });
  });

  test('the skip links are still the first Tab stop, and the arrows do not touch them', async ({ page }) => {
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to main content' });
    await expect(skip).toBeFocused();
    await page.keyboard.press('ArrowRight');
    expect(await selectedIndex(page), 'the photo is off screen, so nothing moves').toBe(0);
    await expect(skip).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main-content')).toBeFocused();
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
    await expect(announce).toHaveText(`Photo 2 of ${PHOTOS}: ${second}`);

    await page.keyboard.press('Enter');
    expect(await selectedIndex(page)).toBe(2);

    await previous.focus();
    await page.keyboard.press('Enter');
    expect(await selectedIndex(page)).toBe(1);
  });

  test('Previous on the first photo goes to the last, and Next on the last to the first', async ({ page }) => {
    await page.getByRole('button', { name: 'Previous photo' }).click();
    expect(await selectedIndex(page)).toBe(LAST);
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
    expect(await focusedIndex(page)).toBe(LAST);
    expect(await selectedIndex(page)).toBe(LAST);

    await page.keyboard.press('ArrowRight');
    expect(await selectedIndex(page), '→ on the last wraps to the first').toBe(0);

    await page.keyboard.press('ArrowLeft');
    expect(await selectedIndex(page), '← on the first wraps to the last').toBe(LAST);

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
      const all = document.querySelectorAll('.media-slider [role="tab"]');
      const tab = all[all.length - 1]!.getBoundingClientRect();
      return tab.left >= track.left - 1 && tab.right <= track.right + 1;
    });
    expect(visible).toBe(true);
  });

  test('Previous, Next, the large photo and the scroll arrows are not Tab stops', async ({ page }) => {
    for (const el of await page
      .locator('.media-slider [data-step], .media-slider [role="tabpanel"], .media-slider .thumbs-arrow')
      .all()) {
      await expect(el).toHaveAttribute('tabindex', '-1');
    }
  });

  test('a one-line legend names the two arrow keys, and nothing about Tab', async ({ page }) => {
    const legend = page.locator('.media-slider-legend');
    await expect(legend).toBeVisible();
    for (const key of ['Left arrow', 'Right arrow']) {
      await expect(legend.locator('kbd').getByRole('img', { name: key })).toBeVisible();
    }
    // It must not send people hunting from wherever focus happens to be.
    await expect(legend).not.toContainText(/Tab|Enter|Home|End|Previous photo|Next photo/);
  });

  // The contents box sits top right but used to come AFTER the article in the
  // page code, so Tab ran down through the article (and a gallery) and then
  // jumped back up. Fixed in all four detail templates on September 23. Only
  // /privacy/ has a contents box since the 2023 graduation, which also had a
  // gallery, was archived.
  test('the contents box comes before the article in the Tab order', async ({ page }) => {
    await page.setViewportSize({ width: 1350, height: 940 });
    await page.goto('/privacy/');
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
    expect(firstToc, `Tab order: ${order.join(' > ')}`).toBeLessThan(order.indexOf('article'));
    expect(order.lastIndexOf('toc'), `Tab order: ${order.join(' > ')}`).toBeLessThan(order.indexOf('article'));
  });

  test('clicking a thumbnail selects it and makes it the Tab stop', async ({ page }) => {
    await tabs(page).nth(6).click();
    expect(await selectedIndex(page)).toBe(6);
    await expect(tabs(page).nth(6)).toHaveAttribute('tabindex', '0');
    await expect(tabs(page).nth(0)).toHaveAttribute('tabindex', '-1');
  });
});
