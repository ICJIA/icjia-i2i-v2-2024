import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

describe("App Configuration", () => {
  const pkg = JSON.parse(
    readFileSync(resolve(__dirname, "../../package.json"), "utf-8"),
  );

  describe("package.json", () => {
    it("has a valid version number", () => {
      expect(pkg.version).toMatch(/^\d+\.\d+\.\d+$/);
    });

    it("has required scripts", () => {
      expect(pkg.scripts.dev).toBeDefined();
      expect(pkg.scripts.build).toBeDefined();
      expect(pkg.scripts.generate).toBeDefined();
      expect(pkg.scripts.test).toBeDefined();
      expect(pkg.scripts["audit:a11y"]).toBeDefined();
    });

    it("does not depend on moment.js", () => {
      expect(pkg.dependencies?.moment).toBeUndefined();
      expect(pkg.devDependencies?.moment).toBeUndefined();
    });

    it("does not depend on lodash (full bundle)", () => {
      expect(pkg.dependencies?.lodash).toBeUndefined();
    });

    it("has vitest as a dev dependency", () => {
      expect(pkg.devDependencies.vitest).toBeDefined();
    });
  });

  describe("Route configuration", () => {
    const routesPath = resolve(
      __dirname,
      "../../app/assets/json/appRoutes.json",
    );
    let routes;

    try {
      routes = JSON.parse(readFileSync(routesPath, "utf-8"));
    } catch {
      routes = null;
    }

    it("appRoutes.json exists and is valid JSON", () => {
      expect(routes).not.toBeNull();
      expect(Array.isArray(routes)).toBe(true);
    });

    it("contains the home route", () => {
      expect(routes).toContain("/");
    });

    it("contains key content routes", () => {
      expect(routes).toContain("/program-overview");
      expect(routes).toContain("/contact");
      expect(routes).toContain("/search");
      expect(routes).toContain("/privacy");
    });
  });
});
