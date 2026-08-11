// Unit tests for src/lib/manualPages.ts.
//
// These entries are hand-maintained and feed the search index, so a stale path
// here means a search result that leads to a 404 — the kind of fault nobody
// notices until a visitor reports it.

import { describe, it, expect } from 'vitest';
import { manualPages } from '~/lib/manualPages';

describe('manual search-index pages', () => {
  it('has entries', () => {
    expect(manualPages.length).toBeGreaterThan(0);
  });

  it('every entry has a title and a path', () => {
    for (const page of manualPages) {
      expect(page.title, JSON.stringify(page)).toBeTruthy();
      expect(page.path, `"${page.title}" has no path`).toBeTruthy();
    }
  });

  it('every path is root-relative with a trailing slash', () => {
    // trailingSlash: 'always' — a bare path splits the page across two
    // analytics rows even though it still resolves.
    for (const page of manualPages) {
      expect(page.path.startsWith('/'), `"${page.title}": ${page.path}`).toBe(true);
      expect(page.path.endsWith('/'), `"${page.title}": ${page.path}`).toBe(true);
    }
  });

  it('no entry points at a page v3 retired', () => {
    const retired = ['/grant-opportunities/'];
    const offenders = manualPages.filter((p) => retired.includes(p.path));
    expect(offenders.map((p) => p.title)).toEqual([]);
  });

  it('paths are unique — a duplicate would show the same result twice', () => {
    const paths = manualPages.map((p) => p.path);
    expect(paths.length).toBe(new Set(paths).size);
  });

  it('titles are unique, so search results are distinguishable', () => {
    const titles = manualPages.map((p) => p.title);
    expect(titles.length).toBe(new Set(titles).size);
  });

  // Every v3 route that is not backed by a Strapi entry has to be listed here
  // or it simply does not exist as far as site search is concerned. All three
  // of these were missing: searching "PARLOR" returned nothing at all, on a
  // site with a page entirely about PARLOR.
  it('indexes the v3 routes that have no Strapi entry behind them', () => {
    const paths = manualPages.map((p) => p.path);
    for (const path of ['/program-approach/', '/spotlight-submission/', '/spotlights/']) {
      expect(paths, `${path} is not searchable`).toContain(path);
    }
  });

  it('the PARLOR entry is findable by the word people will actually type', () => {
    const parlor = manualPages.find((p) => p.path === '/program-approach/');
    expect(parlor).toBeTruthy();
    const haystack = `${parlor!.title} ${parlor!.summary} ${parlor!.searchMeta}`.toLowerCase();
    expect(haystack).toContain('parlor');
  });

  it('no path carries a query string or fragment', () => {
    for (const page of manualPages) {
      expect(page.path).not.toContain('?');
      expect(page.path).not.toContain('#');
    }
  });
});
