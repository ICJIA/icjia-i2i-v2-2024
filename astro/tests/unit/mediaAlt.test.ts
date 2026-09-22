import { describe, expect, it } from 'vitest';
import { cmsAlt, mediaHashFromUrl } from '../../src/lib/mediaAlt';

describe('mediaHashFromUrl', () => {
  it('reads the hash off an original upload URL', () => {
    expect(mediaHashFromUrl('https://i2i.icjia-api.cloud/uploads/chm_IMG_0432_04a3cb401c.jpg')).toBe('chm_IMG_0432_04a3cb401c');
  });
  it('strips Strapi format prefixes so every variant resolves to one file', () => {
    for (const prefix of ['thumbnail_', 'small_', 'medium_', 'large_']) {
      expect(mediaHashFromUrl(`/uploads/${prefix}Meet_the_Team_c494e03eaf.jpg`)).toBe('Meet_the_Team_c494e03eaf');
    }
  });
  it('ignores query strings and fragments', () => {
    expect(mediaHashFromUrl('/uploads/headshot_7d2f3e1a2b.png?updated_at=2026#x')).toBe('headshot_7d2f3e1a2b');
  });
  it('returns null for nothing', () => {
    expect(mediaHashFromUrl(undefined)).toBeNull();
    expect(mediaHashFromUrl('')).toBeNull();
  });
});

describe('cmsAlt', () => {
  it('prefers the media-library alternative text', () => {
    expect(cmsAlt({ alternativeText: 'Headshot of Aaliyah Gaston', caption: 'cap' }, 'fallback')).toBe('Headshot of Aaliyah Gaston');
  });
  it('falls back to the caption, then to the page default', () => {
    expect(cmsAlt({ alternativeText: null, caption: 'The i2i Team, December 2023' }, 'fallback')).toBe('The i2i Team, December 2023');
    expect(cmsAlt({ alternativeText: '   ', caption: '' }, 'fallback')).toBe('fallback');
    expect(cmsAlt(undefined, 'fallback')).toBe('fallback');
  });
});
