import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = [
  { path: "/", name: "Home" },
  { path: "/program-overview", name: "Program Overview" },
  { path: "/contact", name: "Contact" },
  { path: "/email", name: "Email" },
  { path: "/search", name: "Search" },
  { path: "/spotlights", name: "Spotlights" },
  { path: "/biographies", name: "Biographies" },
  { path: "/announcements", name: "Announcements" },
  { path: "/graduations", name: "Graduations" },
  { path: "/cohorts", name: "Cohorts" },
  { path: "/resources", name: "Resources" },
  { path: "/privacy", name: "Privacy" },
  { path: "/translate", name: "Translate" },
];

test.describe("Accessibility - axe-core", () => {
  for (const { path, name } of pages) {
    test(`${name} (${path}) has no axe-core violations`, async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState("networkidle");

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
        .exclude(".v-overlay-container")
        .analyze();

      const violations = results.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        description: v.help,
        nodes: v.nodes.length,
      }));

      expect(violations, `axe violations on ${path}`).toEqual([]);
    });
  }
});

test.describe("Accessibility - Manual Checks", () => {
  test("html lang attribute is set", async ({ page }) => {
    await page.goto("/");
    const lang = await page.getAttribute("html", "lang");
    expect(lang).toBe("en");
  });

  test("skip link becomes visible on focus", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skipLink = page.locator('a[href="#main-content"]');
    await expect(skipLink).toBeVisible();
  });

  test("focus indicators are visible on interactive elements", async ({
    page,
  }) => {
    await page.goto("/");
    // Tab to first focusable element
    await page.keyboard.press("Tab");
    const focused = page.locator(":focus");
    const outline = await focused.evaluate((el) => {
      const style = getComputedStyle(el);
      return style.outlineStyle;
    });
    expect(outline).not.toBe("none");
  });

  test("smooth scroll respects reduced motion preference", async ({ page }) => {
    // Emulate prefers-reduced-motion: reduce
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const scrollBehavior = await page.evaluate(() => {
      return getComputedStyle(document.documentElement).scrollBehavior;
    });
    // With reduced motion, scroll-behavior should be auto (not smooth)
    expect(scrollBehavior).toBe("auto");
  });

  test("external links have new window indicators", async ({ page }) => {
    await page.goto("/");
    const externalLinks = page.locator('a[target="_blank"]');
    const count = await externalLinks.count();
    for (let i = 0; i < count; i++) {
      const link = externalLinks.nth(i);
      const ariaLabel = await link.getAttribute("aria-label");
      const srOnly = await link.locator(".sr-only").count();
      const hasWarning =
        (ariaLabel && ariaLabel.includes("new window")) || srOnly > 0;
      expect(
        hasWarning,
        `External link should indicate new window: ${await link.getAttribute("href")}`,
      ).toBe(true);
    }
  });

  test("email form fields have accessible labels", async ({ page }) => {
    await page.goto("/email");
    const fields = [
      "Subject",
      "First Name",
      "Last Name",
      "Email",
      "Phone Number",
      "Message",
    ];
    for (const field of fields) {
      const input = page.locator(`[aria-label="${field}"]`);
      await expect(
        input,
        `Field "${field}" should have aria-label`,
      ).toBeAttached();
    }
  });

  test("breadcrumb has aria-current on last item", async ({ page }) => {
    await page.goto("/program-overview");
    const breadcrumb = page.locator('nav[aria-label="Breadcrumb"]');
    const currentPage = breadcrumb.locator('[aria-current="page"]');
    await expect(currentPage).toBeAttached();
  });
});
