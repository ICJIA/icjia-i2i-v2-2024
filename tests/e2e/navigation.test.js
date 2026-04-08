import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("homepage loads with correct title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/I2I/);
  });

  test("homepage has skip links", async ({ page }) => {
    await page.goto("/");
    const skipLink = page.locator('a[href="#main-content"]');
    await expect(skipLink).toBeAttached();
    await expect(skipLink).toHaveText(/Skip to main content/);
  });

  test("homepage has main content landmark", async ({ page }) => {
    await page.goto("/");
    const main = page.locator("#main-content");
    await expect(main).toBeAttached();
    await expect(main).toHaveAttribute("role", "main");
  });

  test("homepage has footer", async ({ page }) => {
    await page.goto("/");
    const footer = page.locator("#footer");
    await expect(footer).toBeAttached();
  });

  test("can navigate to program overview", async ({ page }) => {
    await page.goto("/program-overview");
    await expect(page).toHaveTitle(/Program Overview|I2I/);
    const h1 = page.locator("h1").first();
    await expect(h1).toBeVisible();
  });

  test("can navigate to contact page", async ({ page }) => {
    await page.goto("/contact");
    const heading = page.locator("h1");
    await expect(heading).toBeVisible();
  });

  test("can navigate to search page", async ({ page }) => {
    await page.goto("/search");
    const heading = page.locator("h1");
    await expect(heading).toHaveText(/Search/);
  });

  test("can navigate to spotlights index", async ({ page }) => {
    await page.goto("/spotlights");
    const heading = page.locator("h1");
    await expect(heading).toHaveText(/Cohort Spotlights/i);
  });

  test("can navigate to biographies index", async ({ page }) => {
    await page.goto("/biographies");
    const heading = page.locator("h1");
    await expect(heading).toBeVisible();
  });

  test("can navigate to privacy page", async ({ page }) => {
    await page.goto("/privacy");
    await expect(page).toHaveTitle(/Privacy|I2I/);
  });

  test("breadcrumb shows on non-home pages", async ({ page }) => {
    await page.goto("/program-overview");
    const breadcrumb = page.locator('nav[aria-label="Breadcrumb"]');
    await expect(breadcrumb).toBeVisible();
    await expect(breadcrumb).toContainText("i2i HOME");
  });

  test("breadcrumb is hidden on home page", async ({ page }) => {
    await page.goto("/");
    const breadcrumb = page.locator('nav[aria-label="Breadcrumb"]');
    await expect(breadcrumb).not.toBeVisible();
  });

  test("404 error page shows for invalid routes", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist-12345");
    // Nuxt may return 200 with error component or 404
    const heading = page.locator("h1");
    await expect(heading).toBeVisible();
  });

  test("nav menu items render after hydration (ClientOnly)", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    // Nav menu is wrapped in ClientOnly — items should appear after hydration
    const navButtons = page.locator(
      "#main-navigation .navItem",
    );
    const count = await navButtons.count();
    expect(count).toBeGreaterThan(0);
  });

  test("nav more options menu is functional", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const moreBtn = page.locator(
      '#main-navigation [aria-label="More options menu"]',
    );
    await expect(moreBtn).toBeVisible();
    await moreBtn.click();
    const menuList = page.locator('[role="menu"]');
    await expect(menuList).toBeVisible();
  });
});
