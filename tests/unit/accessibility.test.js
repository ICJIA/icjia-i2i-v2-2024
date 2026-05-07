import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";
import { glob } from "fs";

const appDir = resolve(__dirname, "../../app");

/**
 * Reads a file and returns its content as a string.
 */
function readFile(filePath) {
  return readFileSync(filePath, "utf-8");
}

/**
 * Recursively find all .vue files in a directory.
 */
function findVueFiles(dir) {
  const { readdirSync, statSync } = require("fs");
  const { join } = require("path");
  let results = [];
  const items = readdirSync(dir);
  for (const item of items) {
    const full = join(dir, item);
    if (statSync(full).isDirectory()) {
      results = results.concat(findVueFiles(full));
    } else if (item.endsWith(".vue")) {
      results.push(full);
    }
  }
  return results;
}

describe("Accessibility Standards", () => {
  describe("No console.log in production code", () => {
    const vueFiles = findVueFiles(appDir);

    it("has no active console.log statements in Vue files", () => {
      const violations = [];
      for (const file of vueFiles) {
        const content = readFile(file);
        const lines = content.split("\n");
        lines.forEach((line, i) => {
          const trimmed = line.trim();
          // Skip commented-out lines
          if (
            trimmed.startsWith("//") ||
            trimmed.startsWith("*") ||
            trimmed.startsWith("/*")
          )
            return;
          if (
            trimmed.includes("console.log(") ||
            trimmed.includes("console.dir(") ||
            trimmed.includes("console.warn(")
          ) {
            const relative = file.replace(appDir, "app");
            violations.push(
              `${relative}:${i + 1}: ${trimmed.substring(0, 80)}`,
            );
          }
        });
      }
      expect(violations).toEqual([]);
    });
  });

  describe("Skip links", () => {
    it("TheSkipLinks component exists", () => {
      expect(
        existsSync(resolve(appDir, "components/content/TheSkipLinks.vue")),
      ).toBe(true);
    });

    it("skip links target main-content, main-navigation, and footer", () => {
      const content = readFile(
        resolve(appDir, "components/content/TheSkipLinks.vue"),
      );
      expect(content).toContain('href="#main-content"');
      expect(content).toContain('href="#main-navigation"');
      expect(content).toContain('href="#footer"');
    });

    it("skip links respect prefers-reduced-motion", () => {
      const content = readFile(
        resolve(appDir, "components/content/TheSkipLinks.vue"),
      );
      expect(content).toContain("prefers-reduced-motion");
    });
  });

  describe("Main content landmark", () => {
    it("app.vue has main content with proper role and id", () => {
      const content = readFile(resolve(appDir, "app.vue"));
      expect(content).toContain('id="main-content"');
      expect(content).toContain('role="main"');
      expect(content).toContain('tabindex="-1"');
    });

    it("app.vue has lang attribute set on html", () => {
      const content = readFile(resolve(appDir, "app.vue"));
      expect(content).toContain('lang: "en"');
    });
  });

  describe("prefers-reduced-motion", () => {
    it("global CSS wraps smooth scroll in media query", () => {
      const content = readFile(resolve(appDir, "assets/css/app.css"));
      expect(content).toContain("prefers-reduced-motion: no-preference");
      expect(content).toContain("scroll-behavior: smooth");
    });

    it("sidebar transitions respect reduced motion", () => {
      const content = readFile(
        resolve(appDir, "components/content/TheSidebar.vue"),
      );
      expect(content).toContain("prefers-reduced-motion: no-preference");
    });
  });

  describe("External links have new-window warnings", () => {
    it("Attachments.vue has sr-only new window text", () => {
      const content = readFile(
        resolve(appDir, "components/content/Attachments.vue"),
      );
      expect(content).toContain("opens in a new window");
      expect(content).toContain('rel="noopener noreferrer"');
    });

    it("TheFooter.vue has aria-labels with new window text", () => {
      const content = readFile(
        resolve(appDir, "components/content/TheFooter.vue"),
      );
      expect(content).toContain("opens in a new window");
    });
  });

  describe("Focus outlines are not suppressed", () => {
    it("markdown CSS does not suppress focus outlines", () => {
      const content = readFile(
        resolve(appDir, "assets/css/github-markdown.css"),
      );
      // The anchor:focus rule should have a visible outline, not outline:none
      const anchorFocusMatch = content.match(
        /\.markdown-body\s+\.anchor:focus\s*\{[^}]*\}/,
      );
      expect(anchorFocusMatch).not.toBeNull();
      expect(anchorFocusMatch[0]).not.toContain("outline: none");
    });
  });

  describe("TOC is keyboard accessible", () => {
    it("TOC items have tabindex and keyboard handlers", () => {
      const content = readFile(
        resolve(appDir, "components/content/TheTableOfContents.vue"),
      );
      expect(content).toContain('tabindex="0"');
      expect(content).toContain("@keydown.enter");
      expect(content).toContain("@keydown.space.prevent");
      expect(content).toContain('role="button"');
    });
  });

  describe("Form accessibility", () => {
    it("email form has aria-live error summary", () => {
      const content = readFile(resolve(appDir, "pages/email.vue"));
      expect(content).toContain('aria-live="assertive"');
      expect(content).toContain('role="alert"');
    });

    it("email form fields have explicit label associations", () => {
      // Post-migration: form uses native <label for="id"> + <input id="id">
      // pairs (preferred WCAG-2.5.3-safe association) instead of aria-label.
      const content = readFile(resolve(appDir, "pages/email.vue"));
      expect(content).toMatch(/<label[^>]*for="subject"/);
      expect(content).toMatch(/<label[^>]*for="firstname"/);
      expect(content).toMatch(/<label[^>]*for="lastname"/);
      expect(content).toMatch(/<label[^>]*for="email"/);
      expect(content).toMatch(/<label[^>]*for="phone"/);
      expect(content).toMatch(/<label[^>]*for="message"/);
      expect(content).toMatch(/id="subject"/);
      expect(content).toMatch(/id="firstname"/);
      expect(content).toMatch(/id="lastname"/);
      expect(content).toMatch(/id="email"/);
      expect(content).toMatch(/id="phone"/);
      expect(content).toMatch(/id="message"/);
    });
  });

  describe("aria-current on navigation", () => {
    it("TheNav has isCurrentPage helper and aria-current bindings", () => {
      const content = readFile(
        resolve(appDir, "components/content/TheNav.vue"),
      );
      expect(content).toContain("isCurrentPage");
      expect(content).toContain("aria-current");
    });

    it("TheSidebar has isCurrentPage helper and aria-current bindings", () => {
      const content = readFile(
        resolve(appDir, "components/content/TheSidebar.vue"),
      );
      expect(content).toContain("isCurrentPage");
      expect(content).toContain("aria-current");
    });

    it("TheBreadcrumbBar has aria-current on last item", () => {
      const content = readFile(
        resolve(appDir, "components/content/TheBreadcrumbBar.vue"),
      );
      expect(content).toContain('aria-current="page"');
    });

    it("TheBreadcrumbBar uses nav element with aria-label", () => {
      const content = readFile(
        resolve(appDir, "components/content/TheBreadcrumbBar.vue"),
      );
      expect(content).toContain('aria-label="Breadcrumb"');
      expect(content).toMatch(/<nav[\s\S]*aria-label="Breadcrumb"/);
    });
  });

  describe("Cookie warning accessibility", () => {
    it("has proper ARIA dialog attributes", () => {
      const content = readFile(
        resolve(appDir, "components/content/TheCookieWarning.vue"),
      );
      expect(content).toContain('role="alertdialog"');
      expect(content).toContain('aria-labelledby="cookie-heading"');
      expect(content).toContain('aria-describedby="cookie-description"');
    });
  });

  describe("Nav logo accessible name", () => {
    it("logo link does not have an explicit aria-label", () => {
      const content = readFile(
        resolve(appDir, "components/content/TheNav.vue"),
      );
      // The logo NuxtLink should rely on image alt + visible text,
      // not an explicit aria-label that can mismatch (WCAG 2.5.3).
      // Post-migration: tag is <NuxtLink> (PascalCase) — match either form.
      const logoLink = content.match(
        /<(?:nuxt-link|NuxtLink)[\s\S]*?to="\/"[\s\S]*?>/,
      );
      expect(logoLink).not.toBeNull();
      expect(logoLink[0]).not.toContain("aria-label");
    });

    it("logo image has alt text", () => {
      const content = readFile(
        resolve(appDir, "components/content/TheNav.vue"),
      );
      expect(content).toContain('alt="i2i Logo"');
    });

    it("nav menu is wrapped in ClientOnly to prevent hydration mismatch", () => {
      const content = readFile(
        resolve(appDir, "components/content/TheNav.vue"),
      );
      expect(content).toContain("<ClientOnly>");
    });
  });

  describe("Meta tags and SEO", () => {
    it("app.vue has twitter:card meta tag", () => {
      const content = readFile(resolve(appDir, "app.vue"));
      expect(content).toContain('"twitter:card"');
    });

    it("app.vue has og:type meta tag", () => {
      const content = readFile(resolve(appDir, "app.vue"));
      expect(content).toContain('"og:type"');
    });

    it("app.vue has canonical URL link", () => {
      const content = readFile(resolve(appDir, "app.vue"));
      expect(content).toContain('"canonical"');
    });

    it("app.vue has hreflang tags", () => {
      const content = readFile(resolve(appDir, "app.vue"));
      expect(content).toContain("hreflang");
      expect(content).toContain("x-default");
    });

    it("app.vue has JSON-LD structured data", () => {
      const content = readFile(resolve(appDir, "app.vue"));
      expect(content).toContain("application/ld+json");
      expect(content).toContain("schema.org");
    });

    it("app.vue has author meta tag", () => {
      const content = readFile(resolve(appDir, "app.vue"));
      expect(content).toContain('"author"');
      expect(content).toContain(
        "Illinois Criminal Justice Information Authority",
      );
    });

    it("app.vue has og:image:alt and twitter:image:alt", () => {
      const content = readFile(resolve(appDir, "app.vue"));
      expect(content).toContain('"og:image:alt"');
      expect(content).toContain('"twitter:image:alt"');
    });
  });

  describe("llms.txt", () => {
    it("llms.txt exists in public directory", () => {
      const publicDir = resolve(__dirname, "../../public");
      expect(existsSync(resolve(publicDir, "llms.txt"))).toBe(true);
    });

    it("llms.txt contains site description", () => {
      const publicDir = resolve(__dirname, "../../public");
      const content = readFile(resolve(publicDir, "llms.txt"));
      expect(content).toContain("Institute 2 Innovate");
      expect(content).toContain("i2i.illinois.gov");
    });
  });

  describe("Resource hints", () => {
    it("nuxt.config has preconnect hints for third-party domains", () => {
      const content = readFile(
        resolve(__dirname, "../../nuxt.config.js"),
      );
      expect(content).toContain("preconnect");
      expect(content).toContain("dns-prefetch");
      expect(content).toContain("i2i.icjia-api.cloud");
      expect(content).toContain("plausible.icjia.cloud");
    });
  });
});
