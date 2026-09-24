// The "Archived" chip explains itself (the user's request, September 24,
// 2026): a tooltip above the chip says the item is no longer one of the
// site's current pages but is still available, and what "archived" means
// for accessibility. Built to WCAG 1.4.13 (content on hover or focus): it
// can be dismissed with Escape, the pointer can move onto it, and it stays
// until hover or focus leaves. It opens on hover, on keyboard focus and on a
// tap, and screen readers hear it as the chip's description.

import { test, expect, type Page } from '@playwright/test';

const ARCHIVED = '/announcements/i2i-team-growth/';

const chip = (page: Page) => page.locator('.archived-notice .archived-chip');
const tip = (page: Page) => page.locator('.archived-notice [role="tooltip"]');

test.describe('The Archived chip tooltip', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ARCHIVED);
    await expect(chip(page)).toBeVisible();
  });

  test('it is hidden until wanted, then shows on hover — below the chip at the top of a page, clear of the header', async ({ page }) => {
    await expect(tip(page)).toBeHidden();
    await chip(page).hover();
    await expect(tip(page)).toBeVisible();
    // Right under the sticky header there is no room above the chip.
    const [c, t] = [(await chip(page).boundingBox())!, (await tip(page).boundingBox())!];
    const header = (await page.locator('#main-navigation').boundingBox())!;
    expect(t.y, 'below the chip').toBeGreaterThanOrEqual(c.y + c.height - 1);
    expect(t.y, 'clear of the header').toBeGreaterThanOrEqual(header.y + header.height);
  });

  test('with room above, it shows above the chip', async ({ page }) => {
    // An entry's chip on /archive/, further down the page, scrolled to the
    // middle of the window.
    await page.goto('/archive/');
    const wrap = page.locator('main [data-archived-tip]').last();
    const inline = wrap.locator('.archived-chip');
    await inline.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await inline.hover();
    const inlineTip = wrap.locator('[role="tooltip"]');
    await expect(inlineTip).toBeVisible();
    const [c, t] = [(await inline.boundingBox())!, (await inlineTip.boundingBox())!];
    expect(t.y + t.height, 'the tooltip sits above the chip').toBeLessThanOrEqual(c.y + 1);
  });

  test('it says the page is available on request, and what archived means for accessibility', async ({ page }) => {
    const text = ((await tip(page).textContent()) ?? '').replace(/\s+/g, ' ');
    // True wherever the chip appears, /archive/ included: the item is still
    // shown there, but it is not one of the site's current pages.
    expect(text).toMatch(/no longer one of the site.s current pages/i);
    expect(text).not.toMatch(/not on the site/i);
    expect(text).toMatch(/available/i);
    expect(text).toMatch(/cja\.info@illinois\.gov/);
    expect(text).toMatch(/accessible format/i);
    expect(text).toMatch(/ADA/);
    expect(text).toMatch(/WCAG 2\.1 AA/);
  });

  test('screen readers hear it as the chip’s description', async ({ page }) => {
    await expect(chip(page)).toHaveRole('button');
    await expect(chip(page)).toHaveAccessibleName('Archived');
    await expect(chip(page)).toHaveAccessibleDescription(/available/i);
  });

  test('keyboard focus shows it, and Escape hides it without moving focus', async ({ page }) => {
    await chip(page).focus();
    await expect(tip(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(tip(page)).toBeHidden();
    await expect(chip(page)).toBeFocused();
  });

  test('the pointer can move from the chip onto the tooltip and it stays', async ({ page }) => {
    await chip(page).hover();
    const t = (await tip(page).boundingBox())!;
    await page.mouse.move(t.x + t.width / 2, t.y + t.height - 4, { steps: 5 });
    await page.mouse.move(t.x + t.width / 2, t.y + t.height / 2, { steps: 5 });
    await expect(tip(page)).toBeVisible();
  });

  test('on a narrow phone a tap opens it, and all of it stays on screen', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(ARCHIVED);
    await chip(page).click();
    await expect(tip(page)).toBeVisible();
    const t = (await tip(page).boundingBox())!;
    expect(t.x).toBeGreaterThanOrEqual(0);
    expect(t.x + t.width).toBeLessThanOrEqual(320);
    expect(t.y).toBeGreaterThanOrEqual(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });

  test('every Archived chip on the archive page has its own tooltip', async ({ page }) => {
    await page.goto('/archive/');
    const chips = page.locator('.archived-chip');
    const n = await chips.count();
    expect(n).toBeGreaterThan(1);
    const ids = await chips.evaluateAll((els) => els.map((e) => e.getAttribute('aria-describedby')));
    expect(new Set(ids).size, 'no two chips share a tooltip').toBe(n);
    for (const id of ids) await expect(page.locator(`#${id}[role="tooltip"]`)).toHaveCount(1);
  });
});
