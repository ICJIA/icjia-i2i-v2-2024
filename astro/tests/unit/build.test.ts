// Build-output smoke tests.
//
// Confirms the static build emits the routes and assets we expect — sitemap,
// search index, and a representative sample of pages from each collection.
//
// Run after `yarn build`. Skipped if dist/ doesn't exist so this test file
// is safe to include in `vitest run` even on a clean checkout.

import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const distDir = path.dirname(fileURLToPath(new URL('../../dist/', import.meta.url)));
const distPath = path.join(distDir, 'dist');
const distExists = existsSync(distPath);

describe.skipIf(!distExists)('build output', () => {
  it('emits homepage HTML', () => {
    expect(existsSync(path.join(distPath, 'index.html'))).toBe(true);
  });

  it('emits sitemap.xml + sitemap-index.xml + sitemap-0.xml', () => {
    expect(existsSync(path.join(distPath, 'sitemap.xml'))).toBe(true);
    expect(existsSync(path.join(distPath, 'sitemap-index.xml'))).toBe(true);
    expect(existsSync(path.join(distPath, 'sitemap-0.xml'))).toBe(true);
  });

  it('sitemap-0.xml lists at least 30 URLs', () => {
    const xml = readFileSync(path.join(distPath, 'sitemap-0.xml'), 'utf8');
    const urls = xml.match(/<loc>/g) ?? [];
    expect(urls.length).toBeGreaterThanOrEqual(30);
  });

  it('emits searchIndex.json with at least 30 entries', () => {
    const json = readFileSync(path.join(distPath, 'searchIndex.json'), 'utf8');
    const data = JSON.parse(json) as Array<unknown>;
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThanOrEqual(30);
  });

  it.each([
    'biographies/index.html',
    'biographies/clair-daney/index.html',
    'announcements/index.html',
    'spotlights/index.html',
    'spotlights/equiticity/index.html',
    'graduations/index.html',
    'cohorts/index.html',
    'contact/index.html',
    'program-overview/index.html',
    'resources/index.html',
    'search/index.html',
    '404.html',
  ])('emits %s', (relPath) => {
    expect(existsSync(path.join(distPath, relPath))).toBe(true);
  });

  it('homepage has zero <script type="module"> tags (no JS shipped to homepage)', () => {
    const html = readFileSync(path.join(distPath, 'index.html'), 'utf8');
    expect(/<script\s+type="module"/.test(html)).toBe(false);
  });

  it('homepage has the OG image meta tag', () => {
    const html = readFileSync(path.join(distPath, 'index.html'), 'utf8');
    expect(html).toContain('og:image');
    expect(html).toContain('og-template.png');
  });

  it('homepage emits the LCP image as WebP with high fetchpriority', () => {
    // v0.2.0 replaced <picture src="/splash-revised_compressed*.png"> with
    // Astro's <Image> -> <img srcset> so the Sharp pipeline produces WebP.
    //
    // v3 went further: splash.png was a 704 KB raster with the wordmark and
    // tagline baked into the pixels. It is gone, replaced by the i2i logo mark
    // plus live HTML text, so the LCP candidate is now the logo. What this
    // test guards is unchanged in spirit — the eager hero image is WebP,
    // served via srcset rather than one pinned URL, at high fetchpriority.
    //
    // The asset is i2i-logo.png (1352x1380, alpha), not the former
    // i2iSmallFB.png (200x200, opaque white square) which was being upscaled
    // at desktop size and showed ragged edges.
    const html = readFileSync(path.join(distPath, 'index.html'), 'utf8');
    expect(html).toMatch(/<img[^>]+srcset="[^"]*\/_astro\/i2i-logo\.[\w-]+\.webp/);
    expect(html).toContain('fetchpriority="high"');
    // The baked-text raster must not come back.
    expect(html).not.toMatch(/\/_astro\/splash\.[\w-]+\.(webp|png)/);
  });

  it('homepage wordmark and tagline are real text, not pixels', () => {
    // The counterpart to the assertion above: the words that used to live
    // inside splash.png must be in the markup, where search engines, screen
    // readers, and translation tools can reach them.
    const html = readFileSync(path.join(distPath, 'index.html'), 'utf8');
    expect(html).toMatch(/<h1[^>]*>[\s\S]*Institute[\s\S]*Innovate[\s\S]*<\/h1>/);
    for (const word of ['Capacity', 'Equity', 'Grassroots', 'Community']) {
      expect(html).toContain(word);
    }
  });

  it('no <img> points at an absolute i2i.illinois.gov URL', () => {
    // Absolute production URLs are same-origin ONLY on production. On a branch
    // or preview deploy they are cross-origin and blocked outright by
    // `img-src 'self' data: https://i2i.icjia-api.cloud` in netlify.toml.
    //
    // This is exactly how every headshot-less bio broke on the v3 deploy:
    // absoluteMediaURL() fell back to https://i2i.illinois.gov/headshot.png
    // instead of /headshot.png. The failure is invisible on production, which
    // is what makes it worth pinning here.
    //
    // Absolute URLs elsewhere are fine and deliberate — og:image, canonical,
    // JSON-LD and the sitemap all require them. Only image sources are checked.
    const fs = require('node:fs') as typeof import('node:fs');
    const offenders: string[] = [];

    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith('.html')) {
          const html = fs.readFileSync(full, 'utf8');
          const hits = html.match(/<img[^>]*src="https:\/\/i2i\.illinois\.gov[^"]*"/g);
          if (hits) offenders.push(`${path.relative(distPath, full)}: ${hits[0]}`);
        }
      }
    };
    walk(distPath);

    expect(offenders).toEqual([]);
  });

  it('the no-headshot fallback resolves on any origin', () => {
    const html = readFileSync(
      path.join(distPath, 'biographies/andrea-gatewood/index.html'),
      'utf8',
    );
    expect(html).toContain('src="/headshot.png"');
  });

  it('search page loads Fuse.js bundle (the only page that ships JS)', () => {
    const html = readFileSync(path.join(distPath, 'search/index.html'), 'utf8');
    expect(/<script\s+type="module"\s+src="\/_astro\/search/.test(html)).toBe(true);
  });

  it('CSS bundle stays under the regression cap (<80 KB)', () => {
    // Baseline ≈ 50 KB Tailwind output. v0.2.0 self-hosted Roboto via
    // @fontsource/roboto (weights 400/700/900) which adds ~10 KB of
    // unicode-range @font-face rules to the bundle, taking the working
    // size to ~58 KB. Cap bumped to 80 KB so a real regression (e.g. a
    // forgotten Tailwind v3 -> v4 migration, an accidental new font
    // weight) still trips the alarm.
    const cssDir = path.join(distPath, '_astro');
    const fs = require('node:fs') as typeof import('node:fs');
    const files = fs.readdirSync(cssDir).filter((f) => f.endsWith('.css'));
    const totalCss = files.reduce(
      (sum: number, f: string) => sum + statSync(path.join(cssDir, f)).size,
      0,
    );
    expect(totalCss).toBeLessThan(80_000);
  });
});
