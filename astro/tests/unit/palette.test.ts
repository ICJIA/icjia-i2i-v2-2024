// Reads the real token values out of src/styles/global.css and asserts the v3
// contrast law. This test is the reason a later refactor cannot quietly turn
// #fea517 into a text color.

import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { contrastRatio } from '~/lib/contrast';

const cssPath = fileURLToPath(new URL('../../src/styles/global.css', import.meta.url));
const css = readFileSync(cssPath, 'utf8');

function token(name: string): string {
  const match = css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{3,6})\\s*;`));
  if (!match) throw new Error(`token --${name} not found in global.css`);
  return match[1];
}

describe('v3 palette tokens', () => {
  it('defines all five v3 tokens', () => {
    expect(token('color-i2i-orange')).toBe('#fea517');
    expect(token('color-i2i-navy')).toBe('#041f60');
    expect(token('color-i2i-pastel')).toBe('#ffde88');
    expect(() => token('color-i2i-cream')).not.toThrow();
    expect(() => token('color-i2i-ink')).not.toThrow();
  });

  it('navy body text clears AA (4.5:1) on every v3 surface', () => {
    const navy = token('color-i2i-navy');
    for (const surface of [
      '#ffffff',
      token('color-i2i-cream'),
      token('color-i2i-pastel'),
      token('color-i2i-orange'),
    ]) {
      expect(contrastRatio(navy, surface)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('ink body text clears AA (4.5:1) on white and cream', () => {
    const ink = token('color-i2i-ink');
    expect(contrastRatio(ink, '#ffffff')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(ink, token('color-i2i-cream'))).toBeGreaterThanOrEqual(4.5);
  });

  // The guard rail. If someone "fixes" the design by setting orange text on a
  // light surface, this fails and explains why.
  it('documents that orange is unusable as text on light surfaces', () => {
    const orange = token('color-i2i-orange');
    expect(contrastRatio(orange, '#ffffff')).toBeLessThan(3);
    expect(contrastRatio(orange, token('color-i2i-cream'))).toBeLessThan(3);
  });
});

// ContentNotice.astro's palette. These panels flag unfinished content, so they
// are the ones most likely to be restyled in a hurry by whoever is tired of
// looking at them — which is exactly when contrast gets lost.
describe('alert tokens (content-gap notices)', () => {
  it('defines all three alert tokens', () => {
    for (const name of ['color-i2i-alert', 'color-i2i-alert-deep', 'color-i2i-alert-wash']) {
      expect(() => token(name)).not.toThrow();
    }
  });

  it('the header bar clears AA for both its text colors', () => {
    const alert = token('color-i2i-alert');
    // .cn__title
    expect(contrastRatio('#ffffff', alert)).toBeGreaterThanOrEqual(4.5);
    // .cn__label — small and bold, so it needs the full 4.5:1 too.
    expect(contrastRatio(token('color-i2i-pastel'), alert)).toBeGreaterThanOrEqual(4.5);
  });

  it('body copy clears AA on the wash', () => {
    const wash = token('color-i2i-alert-wash');
    expect(contrastRatio(token('color-i2i-ink'), wash)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(token('color-i2i-alert-deep'), wash)).toBeGreaterThanOrEqual(4.5);
  });

  // The whole point of the red is that it is nothing like the brand. If a
  // later "harmonization" pulls it toward orange, these notices stop being
  // noticeable and this fails first.
  it('stays visibly distinct from the brand palette it sits on', () => {
    const alert = token('color-i2i-alert');
    expect(contrastRatio(alert, token('color-i2i-cream'))).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(alert, '#ffffff')).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(alert, token('color-i2i-orange'))).toBeGreaterThanOrEqual(3);
  });
});
