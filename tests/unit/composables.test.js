import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "fs";
import { resolve } from "path";

const composablesDir = resolve(__dirname, "../../app/composables");

describe("Composables", () => {
  describe("useDateFormat", () => {
    it("exports timeAgo function", async () => {
      const mod = await import("~/composables/useDateFormat");
      expect(typeof mod.timeAgo).toBe("function");
    });

    it("exports formatDateShort function", async () => {
      const mod = await import("~/composables/useDateFormat");
      expect(typeof mod.formatDateShort).toBe("function");
    });

    it("exports formatDateMonthYear function", async () => {
      const mod = await import("~/composables/useDateFormat");
      expect(typeof mod.formatDateMonthYear).toBe("function");
    });
  });

  describe("useEventBus", () => {
    it("file exists", () => {
      expect(existsSync(resolve(composablesDir, "useEventBus.js"))).toBe(true);
    });

    it("exports useEvent and useListen", () => {
      const content = readFileSync(
        resolve(composablesDir, "useEventBus.js"),
        "utf-8",
      );
      expect(content).toContain("useEvent");
      expect(content).toContain("useListen");
    });
  });

  describe("states", () => {
    it("file exists", () => {
      expect(existsSync(resolve(composablesDir, "states.ts"))).toBe(true);
    });

    it("exports navigation and translation toggle states", () => {
      const content = readFileSync(
        resolve(composablesDir, "states.ts"),
        "utf-8",
      );
      expect(content).toContain("useNavToggle");
      expect(content).toContain("useTranslateToggle");
    });
  });
});
