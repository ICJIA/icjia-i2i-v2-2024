import { test, expect } from "@playwright/test";

test.describe("Contact Form (/email)", () => {
  test("form loads with all required fields", async ({ page }) => {
    await page.goto("/email");
    const heading = page.locator("h1");
    await expect(heading).toHaveText(/Contact i2i/);

    await expect(page.locator('[aria-label="Subject"]')).toBeAttached();
    await expect(page.locator('[aria-label="First Name"]')).toBeAttached();
    await expect(page.locator('[aria-label="Last Name"]')).toBeAttached();
    await expect(page.locator('[aria-label="Email"]')).toBeAttached();
    await expect(page.locator('[aria-label="Phone Number"]')).toBeAttached();
    await expect(page.locator('[aria-label="Message"]')).toBeAttached();
  });

  test("form has submit and clear buttons", async ({ page }) => {
    await page.goto("/email");
    const submit = page.locator('button:has-text("Submit")');
    const clear = page.locator('button:has-text("Clear")');
    await expect(submit).toBeVisible();
    await expect(clear).toBeVisible();
  });

  test("form fields have placeholder text", async ({ page }) => {
    await page.goto("/email");
    const subject = page.locator('[aria-label="Subject"]');
    await expect(subject).toHaveAttribute("placeholder", "Enter subject");
  });

  test("form fields are marked as required", async ({ page }) => {
    await page.goto("/email");
    const subject = page.locator('[aria-label="Subject"]');
    await expect(subject).toHaveAttribute("aria-required", "true");
  });
});
