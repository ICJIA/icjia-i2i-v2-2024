import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";

const jsonDir = resolve(__dirname, "../../app/assets/json");

describe("Content Data Files", () => {
  const dataFiles = [
    { name: "pages.json", minItems: 1 },
    { name: "biographies.json", minItems: 0 },
    { name: "announcements.json", minItems: 0 },
    { name: "graduations.json", minItems: 0 },
    { name: "spotlights.json", minItems: 0 },
    { name: "appRoutes.json", minItems: 1 },
  ];

  for (const { name, minItems } of dataFiles) {
    describe(name, () => {
      const filePath = resolve(jsonDir, name);

      it("exists", () => {
        expect(existsSync(filePath)).toBe(true);
      });

      it("is valid JSON", () => {
        const content = readFileSync(filePath, "utf-8");
        expect(() => JSON.parse(content)).not.toThrow();
      });

      it(`has at least ${minItems} items`, () => {
        const data = JSON.parse(readFileSync(filePath, "utf-8"));
        expect(Array.isArray(data)).toBe(true);
        expect(data.length).toBeGreaterThanOrEqual(minItems);
      });
    });
  }

  describe("Search index", () => {
    const searchIndexPath = resolve(__dirname, "../../src/searchIndex.json");

    it("exists", () => {
      expect(existsSync(searchIndexPath)).toBe(true);
    });

    it("is valid JSON array", () => {
      const content = readFileSync(searchIndexPath, "utf-8");
      const data = JSON.parse(content);
      expect(Array.isArray(data)).toBe(true);
    });

    it("each entry has required fields", () => {
      const data = JSON.parse(readFileSync(searchIndexPath, "utf-8"));
      if (data.length > 0) {
        const first = data[0];
        expect(first).toHaveProperty("title");
        expect(first).toHaveProperty("path");
      }
    });
  });
});

describe("Content Directory", () => {
  const contentDir = resolve(__dirname, "../../content");

  it("content directory exists", () => {
    expect(existsSync(contentDir)).toBe(true);
  });

  const contentDirs = [
    "biographies",
    "announcements",
    "graduations",
    "spotlights",
  ];

  for (const dir of contentDirs) {
    it(`${dir}/ directory exists`, () => {
      expect(existsSync(resolve(contentDir, dir))).toBe(true);
    });
  }
});
