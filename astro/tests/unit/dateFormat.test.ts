// Unit tests for src/lib/dateFormat.ts.
// Ported from app/composables/useDateFormat.test.js.

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  timeAgo,
  formatDateShort,
  formatDateMonthYear,
} from '~/lib/dateFormat';

describe('dateFormat', () => {
  describe('timeAgo', () => {
    beforeEach(() => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date('2026-03-23T12:00:00Z'));
    });
    afterEach(() => {
      vi.useRealTimers();
    });

    it('returns relative time for a date 3 days ago', () => {
      expect(timeAgo('2026-03-20T12:00:00Z')).toBe('3 days ago');
    });

    it('returns relative time for a date 1 hour ago', () => {
      expect(timeAgo('2026-03-23T11:00:00Z')).toBe('1 hour ago');
    });

    it('returns relative time for a date 2 months ago', () => {
      expect(timeAgo('2026-01-23T12:00:00Z')).toMatch(/months ago/);
    });

    it('returns relative time for a date in the future', () => {
      expect(timeAgo('2026-03-26T12:00:00Z')).toBe('in 3 days');
    });

    it('returns seconds for very recent dates', () => {
      expect(timeAgo('2026-03-23T11:59:55Z')).toMatch(/seconds? ago|now/i);
    });

    it('returns empty string for null/undefined', () => {
      expect(timeAgo(null)).toBe('');
      expect(timeAgo(undefined)).toBe('');
    });
  });

  describe('formatDateShort', () => {
    it("formats date as 'Mon D, YYYY'", () => {
      expect(formatDateShort('2026-01-05T12:00:00Z')).toMatch(/Jan\s+5,\s+2026/);
    });

    it('formats December dates', () => {
      expect(formatDateShort('2025-12-25T12:00:00Z')).toMatch(/Dec\s+25,\s+2025/);
    });

    it('returns empty string for null/undefined', () => {
      expect(formatDateShort(null)).toBe('');
      expect(formatDateShort(undefined)).toBe('');
    });
  });

  describe('formatDateMonthYear', () => {
    it("formats date as 'Month YYYY'", () => {
      expect(formatDateMonthYear('2026-01-15T12:00:00Z')).toMatch(/January\s+2026/);
    });

    it('formats August dates', () => {
      expect(formatDateMonthYear('2025-08-15T12:00:00Z')).toMatch(/August\s+2025/);
    });

    it('returns empty string for null/undefined', () => {
      expect(formatDateMonthYear(null)).toBe('');
      expect(formatDateMonthYear(undefined)).toBe('');
    });
  });
});
