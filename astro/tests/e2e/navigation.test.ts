// Smoke tests against the Astro static build (run via `yarn test:e2e`).
// Adapted from the Nuxt navigation tests — selectors updated to match the
// Astro markup (no Vuetify-generated IDs).

import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('homepage loads with title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Home|i2i|Institute 2 Innovate/i);
  });

  test('homepage has skip links', async ({ page }) => {
    await page.goto('/');
    const skip = page.locator('a[href="#main-content"]');
    await expect(skip).toHaveText(/Skip to main content/i);
  });

  test('homepage has main landmark with role="main"', async ({ page }) => {
    await page.goto('/');
    const main = page.locator('#main-content');
    await expect(main).toBeAttached();
    await expect(main).toHaveAttribute('role', 'main');
  });

  test('homepage has fixed nav with logo', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#main-navigation')).toBeVisible();
    await expect(page.locator('#main-navigation img[alt="i2i Logo"]')).toBeVisible();
  });

  test('homepage has footer', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('footer')).toBeAttached();
  });

  test('biographies index lists team members', async ({ page }) => {
    await page.goto('/biographies/');
    const h1 = page.locator('main h1').first();
    await expect(h1).toContainText(/meet the team/i);
    const cards = page.locator('a.bio-card');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('spotlights index lists cohort spotlights', async ({ page }) => {
    await page.goto('/spotlights/');
    const h1 = page.locator('main h1').first();
    await expect(h1).toContainText(/cohort spotlights/i);
  });

  test('contact page renders heading', async ({ page }) => {
    await page.goto('/contact/');
    await expect(page.locator('h1').first()).toBeVisible();
  });

  test('search page is reachable', async ({ page }) => {
    await page.goto('/search/');
    await expect(page.locator('h1').first()).toContainText(/Search/i);
  });

  test('sitemap.xml is served', async ({ page }) => {
    const res = await page.goto('/sitemap.xml');
    expect(res?.status()).toBe(200);
  });
});

// The PARLOR page had no menu entry at all after the v3 rebuild moved it onto
// its own route — reachable only by typing the URL, and absent from search.
// SiteNav renders navMenu twice (desktop dropdown, mobile drawer), so both
// need checking: a fix that reaches only one is the bug half-solved.
test.describe('PARLOR reachability', () => {
  const PARLOR = 'a[href="/program-approach/"]';

  test('the desktop Resources dropdown links to the PARLOR page', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');

    const nav = page.locator('nav[aria-label="Main"]');
    // Native <details>/<summary> — open it the way a visitor would.
    await nav.getByText('Resources', { exact: true }).click();

    const link = nav.locator(PARLOR);
    await expect(link).toBeVisible();
    await expect(link).toContainText(/parlor/i);

    await link.click();
    await expect(page).toHaveURL(/\/program-approach\/$/);
    await expect(page.locator('h1')).toContainText(/parlor/i);
  });

  test('the mobile drawer links to the PARLOR page', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/');

    await page.locator('summary:has-text("MENU")').click();
    const link = page.locator('nav[aria-label="Mobile"]').locator(PARLOR);
    await expect(link).toBeVisible();

    await link.click();
    await expect(page).toHaveURL(/\/program-approach\/$/);
  });

  test('site search finds the PARLOR page by name', async ({ page }) => {
    const res = await page.goto('/searchIndex.json');
    const index = (await res!.json()) as Array<{ title: string; path: string }>;

    const parlor = index.find((e) => e.path === '/program-approach/');
    expect(parlor, '/program-approach/ is missing from the search index').toBeTruthy();
    expect(parlor!.title).toMatch(/parlor/i);
  });

  test('the retired Grant Opportunities page is gone from the search index', async ({ page }) => {
    // Its Strapi row still exists, so without an explicit filter it kept
    // showing up under its old title and 301'd the visitor somewhere else.
    const res = await page.goto('/searchIndex.json');
    const index = (await res!.json()) as Array<{ path: string }>;
    expect(index.map((e) => e.path)).not.toContain('/grant-opportunities/');
  });
});
