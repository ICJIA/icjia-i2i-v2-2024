// Unit tests for src/lib/cmsImage.ts.
//
// `astro:assets` is a build-only virtual module, so getImage() is stubbed via
// an alias in vitest.config.ts — see tests/stubs/astro-assets.ts.

import { describe, it, expect } from 'vitest';
import { getCmsImage, isCmsUrl } from '~/lib/cmsImage';

describe('isCmsUrl', () => {
  it('recognises Strapi-hosted uploads', () => {
    expect(isCmsUrl('https://i2i.icjia-api.cloud/uploads/photo.jpg')).toBe(true);
  });

  it('rejects the public site, which is not the CMS', () => {
    // The bio-headshot bug hinged on this distinction: /headshot.png resolves
    // against i2i.illinois.gov, which must NOT be treated as a CMS asset.
    expect(isCmsUrl('https://i2i.illinois.gov/headshot.png')).toBe(false);
    expect(isCmsUrl('/headshot.png')).toBe(false);
  });

  it('rejects arbitrary third-party hosts', () => {
    expect(isCmsUrl('https://example.org/photo.jpg')).toBe(false);
  });

  it('returns false rather than throwing on empty or malformed input', () => {
    expect(isCmsUrl(undefined)).toBe(false);
    expect(isCmsUrl(null)).toBe(false);
    expect(isCmsUrl('')).toBe(false);
    expect(isCmsUrl('not a url at all')).toBe(false);
  });
});

describe('getCmsImage', () => {
  it('returns empty attributes for falsy input, safe to spread onto an element', async () => {
    const r = await getCmsImage(undefined);
    expect(r.src).toBe('');
    expect(r.srcset).toBe('');
    expect(typeof r.sizes).toBe('string');
  });

  it('passes a local /public path through without optimizing it', async () => {
    // getImage() only handles configured remote origins and bundled assets.
    // Handing it a root-relative path throws, so these short-circuit — which is
    // what stops the build logging a warning for every headshot-less bio.
    const r = await getCmsImage('/headshot.png');
    expect(r.src).toBe('/headshot.png');
    expect(r.srcset).toBe('');
  });

  it('leaves any non-http path alone', async () => {
    for (const path of ['/a/b.png', './relative.png', 'bare.png']) {
      expect((await getCmsImage(path)).src).toBe(path);
    }
  });

  it('optimizes a remote CMS image into a srcset', async () => {
    const r = await getCmsImage('https://i2i.icjia-api.cloud/uploads/photo.jpg', {
      widths: [240, 480],
    });
    expect(r.src).toMatch(/^\/_astro\//);
    expect(r.srcset).toContain('240w');
    expect(r.srcset).toContain('480w');
  });

  it('honours the sizes attribute it is given', async () => {
    const r = await getCmsImage('https://i2i.icjia-api.cloud/uploads/photo.jpg', {
      sizes: '120px',
    });
    expect(r.sizes).toBe('120px');
  });

  it('defaults sizes to full width when none is given', async () => {
    const r = await getCmsImage('https://i2i.icjia-api.cloud/uploads/photo.jpg');
    expect(r.sizes).toBe('100vw');
  });

  it('reports intrinsic dimensions so callers can reserve layout space', async () => {
    const r = await getCmsImage('https://i2i.icjia-api.cloud/uploads/photo.jpg');
    expect(typeof r.width).toBe('number');
    expect(typeof r.height).toBe('number');
  });
});
