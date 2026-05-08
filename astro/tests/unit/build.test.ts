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

  it('homepage has the LCP splash <picture> element', () => {
    const html = readFileSync(path.join(distPath, 'index.html'), 'utf8');
    expect(html).toContain('<picture');
    expect(html).toContain('splash-revised_compressed-min.png');
  });

  it('search page loads Fuse.js bundle (the only page that ships JS)', () => {
    const html = readFileSync(path.join(distPath, 'search/index.html'), 'utf8');
    expect(/<script\s+type="module"\s+src="\/_astro\/search/.test(html)).toBe(true);
  });

  it('CSS bundle is reasonably small (<50 KB)', () => {
    const cssDir = path.join(distPath, '_astro');
    const fs = require('node:fs') as typeof import('node:fs');
    const files = fs.readdirSync(cssDir).filter((f) => f.endsWith('.css'));
    const totalCss = files.reduce(
      (sum: number, f: string) => sum + statSync(path.join(cssDir, f)).size,
      0,
    );
    expect(totalCss).toBeLessThan(50_000);
  });
});
