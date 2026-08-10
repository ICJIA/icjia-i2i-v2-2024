import { test, expect } from '@playwright/test';

test.describe('v3 Training & Technical Assistance', () => {
  test('renders the merged page with both sections', async ({ page }) => {
    await page.goto('/training-and-technical-assistance/');
    await expect(
      page.getByRole('heading', { name: /training & technical assistance/i }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /crack the code to grant success/i }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /grant opportunities/i }),
    ).toBeVisible();
  });

  test('exposes both CTAs as links to the ICJIA grant pages', async ({ page }) => {
    await page.goto('/training-and-technical-assistance/');
    await expect(
      page.getByRole('link', { name: /learn more & register here/i }),
    ).toHaveAttribute('href', 'https://icjia.illinois.gov/grants/training/');
    await expect(
      page.getByRole('link', { name: /learn more & apply here/i }),
    ).toHaveAttribute('href', 'https://icjia.illinois.gov/grants/funding/');
  });

  test('no longer builds a standalone /grant-opportunities/ page', async ({ page }) => {
    // The 301 itself lives in netlify.toml and cannot be exercised by `astro
    // preview`; Task 8 verifies it on the branch deploy. What IS verifiable
    // here is that the old page is gone from the build, which is the half that
    // would silently collide with the new static route.
    const res = await page.goto('/grant-opportunities/');
    expect(res?.status()).toBe(404);
  });
});
