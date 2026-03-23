import { test, expect } from "@playwright/test";

test.describe("Search", () => {
  test("search page has search input", async ({ page }) => {
    await page.goto("/search");
    const input = page.locator("#textfield");
    await expect(input).toBeVisible();
    await expect(input).toBeFocused();
  });

  test("search returns results for valid query", async ({ page }) => {
    await page.goto("/search");
    const input = page.locator("#textfield");
    await input.click();
    await page.keyboard.type("program", { delay: 50 });
    await page.waitForTimeout(1000);
    const status = page.locator('[aria-atomic="true"][role="status"]');
    const text = await status.textContent();
    const match = text.match(/(\d+)\s+search\s+result/);
    expect(match).not.toBeNull();
    expect(parseInt(match[1])).toBeGreaterThan(0);
  });

  test("search results are keyboard accessible", async ({ page }) => {
    await page.goto("/search");
    const input = page.locator("#textfield");
    await input.fill("program");
    await page.waitForTimeout(500);
    const cards = page.locator('[role="article"]');
    const count = await cards.count();
    if (count > 0) {
      const firstCard = cards.first();
      await expect(firstCard).toHaveAttribute("tabindex", "0");
    }
  });

  test("clear button resets search", async ({ page }) => {
    await page.goto("/search");
    const input = page.locator("#textfield");
    await input.fill("program");
    await page.waitForTimeout(500);
    const clearBtn = page.locator('button:has-text("Clear")');
    await clearBtn.click();
    const status = page.locator('[aria-atomic="true"][role="status"]');
    await expect(status).toContainText("0 search results found");
  });

  test("search status uses aria-live for screen readers", async ({ page }) => {
    await page.goto("/search");
    const status = page.locator('[aria-atomic="true"][role="status"]');
    await expect(status).toHaveAttribute("aria-live", "polite");
    await expect(status).toHaveAttribute("aria-atomic", "true");
  });
});
