import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  timeAgo,
  formatDateShort,
  formatDateMonthYear,
} from "~/composables/useDateFormat";

describe("useDateFormat", () => {
  describe("timeAgo", () => {
    let now;

    beforeEach(() => {
      now = new Date("2026-03-23T12:00:00Z");
      vi.useFakeTimers();
      vi.setSystemTime(now);
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("returns relative time for a date 3 days ago", () => {
      const result = timeAgo("2026-03-20T12:00:00Z");
      expect(result).toBe("3 days ago");
    });

    it("returns relative time for a date 1 hour ago", () => {
      const result = timeAgo("2026-03-23T11:00:00Z");
      expect(result).toBe("1 hour ago");
    });

    it("returns relative time for a date 2 months ago", () => {
      const result = timeAgo("2026-01-23T12:00:00Z");
      expect(result).toMatch(/months ago/);
    });

    it("returns relative time for a date in the future", () => {
      const result = timeAgo("2026-03-26T12:00:00Z");
      expect(result).toBe("in 3 days");
    });

    it("returns 'just now' or similar for very recent dates", () => {
      const result = timeAgo("2026-03-23T11:59:55Z");
      expect(result).toMatch(/seconds? ago|just now/i);
    });
  });

  describe("formatDateShort", () => {
    it("formats date as 'Mon D, YYYY'", () => {
      // Use midday UTC to avoid timezone day-shift issues
      const result = formatDateShort("2026-01-05T12:00:00Z");
      expect(result).toMatch(/Jan\s+5,\s+2026/);
    });

    it("formats a different date correctly", () => {
      const result = formatDateShort("2025-12-25T12:00:00Z");
      expect(result).toMatch(/Dec\s+25,\s+2025/);
    });

    it("handles ISO date strings with time", () => {
      const result = formatDateShort("2026-06-15T12:00:00Z");
      expect(result).toMatch(/Jun\s+15,\s+2026/);
    });
  });

  describe("formatDateMonthYear", () => {
    it("formats date as 'Month YYYY'", () => {
      const result = formatDateMonthYear("2026-01-15T12:00:00Z");
      expect(result).toMatch(/January\s+2026/);
    });

    it("formats a different month correctly", () => {
      const result = formatDateMonthYear("2025-08-15T12:00:00Z");
      expect(result).toMatch(/August\s+2025/);
    });
  });
});
