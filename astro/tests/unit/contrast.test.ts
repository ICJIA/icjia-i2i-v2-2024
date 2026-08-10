// Unit tests for src/lib/contrast.ts — WCAG 2.1 relative luminance + contrast ratio.

import { describe, it, expect } from 'vitest';
import { relativeLuminance, contrastRatio } from '~/lib/contrast';

describe('relativeLuminance', () => {
  it('returns 0 for black and 1 for white', () => {
    expect(relativeLuminance('#000000')).toBeCloseTo(0, 5);
    expect(relativeLuminance('#ffffff')).toBeCloseTo(1, 5);
  });

  it('accepts hex with or without the leading hash', () => {
    expect(relativeLuminance('fea517')).toBeCloseTo(relativeLuminance('#fea517'), 10);
  });

  it('accepts 3-digit shorthand hex', () => {
    expect(relativeLuminance('#fff')).toBeCloseTo(1, 5);
  });

  it('throws on malformed input rather than returning NaN', () => {
    expect(() => relativeLuminance('#gggggg')).toThrow(/invalid hex/i);
    expect(() => relativeLuminance('#ff')).toThrow(/invalid hex/i);
  });
});

describe('contrastRatio', () => {
  it('is 21:1 for black on white', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 2);
  });

  it('is 1:1 for a color against itself', () => {
    expect(contrastRatio('#fea517', '#fea517')).toBeCloseTo(1, 5);
  });

  it('is order-independent', () => {
    expect(contrastRatio('#041f60', '#ffde88')).toBeCloseTo(
      contrastRatio('#ffde88', '#041f60'), 10,
    );
  });

  // These four values are the whole reason this module exists — they are the
  // arithmetic behind the v3 "contrast law" in the plan's Global Constraints.
  it('computes the v3 palette pairings', () => {
    expect(contrastRatio('#fea517', '#ffffff')).toBeCloseTo(1.98, 1);
    expect(contrastRatio('#041f60', '#ffffff')).toBeCloseTo(15.33, 1);
    expect(contrastRatio('#041f60', '#fea517')).toBeCloseTo(7.74, 1);
    expect(contrastRatio('#041f60', '#ffde88')).toBeCloseTo(11.72, 1);
  });
});
