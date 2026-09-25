// Build-time-generated search index — replaces creators/createSearchIndex.mjs.
//
// Astro emits this as /searchIndex.json in the static build. The /search page
// fetches it on first interaction and feeds it to Fuse.js for fuzzy search.
//
// One file = one build-time JSON dump. No prebuild script, no fixtures on disk.

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { manualPages } from '~/lib/manualPages';
import { hiddenAddresses } from '~/lib/archiveManifest';

interface SearchEntry {
  id: string;
  title: string;
  slug: string;
  summary: string;
  searchMeta: string;
  rawText: string;
  path: string;
  url: string;
  type: 'biography' | 'announcement' | 'spotlight' | 'graduation' | 'page' | 'manual';
}

const SITE = 'https://i2i.illinois.gov';

// Routes v3 retired. Empty since Week 8: /grant-opportunities/ was on this
// list while it 301'd to Training & Technical Assistance, and came back as a
// page when i2i asked for it to stay in the site map. The mechanism stays for
// the next retirement — a Strapi row that outlives its page would otherwise
// keep surfacing in search under a title that no longer answers anything.
const RETIRED_PATHS = new Set<string>([]);

const isRetired = (path: string) =>
  RETIRED_PATHS.has(path.endsWith('/') ? path : `${path}/`);

export const GET: APIRoute = async () => {
  const [bios, announcements, spotlights, graduations, pages] =
    await Promise.all([
      getCollection('biographies'),
      getCollection('announcements'),
      getCollection('spotlights'),
      getCollection('graduations'),
      getCollection('pages'),
    ]);

  // Archived material is left out of search entirely: it is kept on /archive/
  // for reference and asked for by email (src/lib/archive.ts), and the
  // archive page itself is hidden from search in manualPages.ts.
  const index: SearchEntry[] = [];

  for (const b of bios) {
    if (b.data.hideFromSearch || b.data.archived) continue;
    const path = `/biographies/${b.data.slug}/`;
    index.push({
      id: `bio-${b.data.id}`,
      title: b.data.title,
      slug: b.data.slug,
      summary: b.data.summary || '',
      searchMeta: b.data.searchMeta || '',
      rawText: b.data.rawText || '',
      path,
      url: `${SITE}${path}`,
      type: 'biography',
    });
  }

  for (const a of announcements) {
    if (a.data.hideFromSearch || a.data.archived) continue;
    const path = `/announcements/${a.data.slug}/`;
    index.push({
      id: `announcement-${a.data.id}`,
      title: a.data.title,
      slug: a.data.slug,
      summary: a.data.summary || '',
      searchMeta: a.data.searchMeta || '',
      rawText: a.data.rawText || '',
      path,
      url: `${SITE}${path}`,
      type: 'announcement',
    });
  }

  for (const s of spotlights) {
    if (s.data.hideFromSearch || s.data.archived) continue;
    const path = `/spotlights/${s.data.slug}/`;
    index.push({
      id: `spotlight-${s.data.id}`,
      title: s.data.title,
      slug: s.data.slug,
      summary: s.data.summary || s.data.tagline || '',
      searchMeta: s.data.searchMeta || '',
      rawText: s.data.rawText || '',
      path,
      url: `${SITE}${path}`,
      type: 'spotlight',
    });
  }

  for (const g of graduations) {
    if (g.data.hideFromSearch || g.data.archived) continue;
    const path = `/graduations/${g.data.slug}/`;
    index.push({
      id: `graduation-${g.data.id}`,
      title: g.data.title,
      slug: g.data.slug,
      summary: g.data.summary || '',
      searchMeta: g.data.searchMeta || '',
      rawText: g.data.rawText || '',
      path,
      url: `${SITE}${path}`,
      type: 'graduation',
    });
  }

  for (const p of pages) {
    if (p.data.hideFromSearch || p.data.archived) continue;
    const livePath = p.data.path || '/';
    if (isRetired(livePath)) continue;
    const path = livePath.endsWith('/') ? livePath : `${livePath}/`;
    index.push({
      id: `page-${p.data.id}`,
      title: p.data.title,
      slug: p.data.slug,
      summary: p.data.summary || '',
      searchMeta: p.data.searchMeta || '',
      rawText: p.data.rawText || '',
      path,
      url: `${SITE}${path}`,
      type: 'page',
    });
  }

  // A list page whose every entry is archived (Cohort Graduations, once its
  // one graduation was) is left out with them, and so is a list with no
  // current entry (Announcements, once its one post was archived).
  const gone = await hiddenAddresses();
  for (const m of manualPages) {
    if (m.hideFromSearch || gone.has(m.path)) continue;
    index.push({
      id: m.id,
      title: m.title,
      slug: m.slug,
      summary: m.summary,
      searchMeta: m.searchMeta,
      rawText: '',
      path: m.path.endsWith('/') ? m.path : `${m.path}/`,
      url: m.url,
      type: 'manual',
    });
  }

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json' },
  });
};
