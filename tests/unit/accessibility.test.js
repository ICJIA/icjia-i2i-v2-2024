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

    it("email form fields have aria-label attributes", () => {
      const content = readFile(resolve(appDir, "pages/email.vue"));
      expect(content).toContain('aria-label="Subject"');
      expect(content).toContain('aria-label="First Name"');
      expect(content).toContain('aria-label="Last Name"');
      expect(content).toContain('aria-label="Email"');
      expect(content).toContain('aria-label="Phone Number"');
      expect(content).toContain('aria-label="Message"');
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
});
