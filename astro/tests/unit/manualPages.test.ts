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

  it('no path carries a query string or fragment', () => {
    for (const page of manualPages) {
      expect(page.path).not.toContain('?');
      expect(page.path).not.toContain('#');
    }
  });
});
