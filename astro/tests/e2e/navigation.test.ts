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
    await expect(page.locator('#main-navigation a[aria-label="Institute 2 Innovate, home page"] img[alt=""]')).toBeVisible();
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
