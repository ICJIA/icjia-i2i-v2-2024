import { describe, it, expect } from "vitest";
import { existsSync, readFileSync, readdirSync } from "fs";
import { resolve } from "path";

const componentsDir = resolve(
  __dirname,
  "../../app/components/content"
);

describe("Component Files", () => {
  const requiredComponents = [
    "TheNav.vue",
    "TheFooter.vue",
    "TheSidebar.vue",
    "TheSkipLinks.vue",
    "TheBreadcrumbBar.vue",
    "TheCookieWarning.vue",
    "TheTableOfContents.vue",
    "TheTranslationModal.vue",
    "HomeSplash.vue",
    "HomeDirectory.vue",
    "CardVertical.vue",
    "Attachments.vue",
    "MediaGallery.vue",
    "MediaSlider.vue",
    "TextModal.vue",
  ];

  for (const component of requiredComponents) {
    it(`${component} exists`, () => {
      expect(existsSync(resolve(componentsDir, component))).toBe(true);
    });
  }

  describe("All components use script setup", () => {
    const components = readdirSync(componentsDir).filter((f) =>
      f.endsWith(".vue")
    );

    for (const file of components) {
      it(`${file} uses <script setup> or has no script`, () => {
        const content = readFileSync(resolve(componentsDir, file), "utf-8");
        const hasScript = content.includes("<script");
        if (hasScript) {
          const hasScriptSetup = content.includes("<script setup");
          const hasOptionsApi = content.match(/<script>\s*\n\s*export default/);
          expect(
            hasScriptSetup || !hasOptionsApi,
            `${file} should use <script setup> instead of Options API`
          ).toBe(true);
        }
      });
    }
  });
});

describe("Page Files", () => {
  const pagesDir = resolve(__dirname, "../../app/pages");

  const requiredPages = [
    "email.vue",
    "search.vue",
    "index.vue",
  ];

  for (const page of requiredPages) {
    it(`${page} exists`, () => {
      expect(existsSync(resolve(pagesDir, page))).toBe(true);
    });
  }

  const requiredDirs = [
    "biographies",
    "announcements",
    "graduations",
    "spotlights",
  ];

  for (const dir of requiredDirs) {
    it(`${dir}/ page directory exists`, () => {
      expect(existsSync(resolve(pagesDir, dir))).toBe(true);
    });
  }
});

describe("Layout Files", () => {
  it("app.vue root layout exists", () => {
    expect(existsSync(resolve(__dirname, "../../app/app.vue"))).toBe(true);
  });

  it("error.vue exists", () => {
    expect(existsSync(resolve(__dirname, "../../app/error.vue"))).toBe(true);
  });
});
