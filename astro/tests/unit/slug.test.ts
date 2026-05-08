// Unit tests for src/lib/slug.ts.

import { describe, it, expect } from 'vitest';
import { toSlug } from '~/lib/slug';

describe('toSlug', () => {
  it('converts simple title to slug', () => {
    expect(toSlug('Meet the Team')).toBe('meet-the-team');
  });

  it('strips special characters in strict mode', () => {
    // slugify's `strict: true` keeps the ampersand-to-"and" replacement.
    expect(toSlug('Cohort Spotlights & More!')).toBe('cohort-spotlights-and-more');
  });

  it('lowercases the output', () => {
    expect(toSlug('PROGRAM OVERVIEW')).toBe('program-overview');
  });

  it('handles names with apostrophes', () => {
    expect(toSlug("Andrea's Bio")).toBe('andreas-bio');
  });

  it('returns empty string for null/undefined/empty', () => {
    expect(toSlug(null)).toBe('');
    expect(toSlug(undefined)).toBe('');
    expect(toSlug('')).toBe('');
  });
});
