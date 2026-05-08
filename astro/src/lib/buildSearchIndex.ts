// Search index builder — replaces creators/createSearchIndex.mjs.
//
// Called from a custom Astro integration (registered in astro.config.ts) at
// `astro:build:done`. Reads from the live content collections rather than
// the per-collection JSON fixtures the Nuxt pipeline writes.
//
// Output: dist/searchIndex.json + dist/siteMeta.json
// Consumer: src/pages/search.astro (Fuse.js-powered island)

import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { getCollection } from 'astro:content';

interface SearchEntry {
  id: string;
  uuid: string;
  title?: string;
  summary?: string | null;
  rawText?: string;
  path?: string;
  searchMeta?: string | null;
  hideFromSearch?: boolean;
  hideFromSitemap?: boolean;
}

function uuid(): string {
  // Browser-grade randomness is overkill for build-time IDs.
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export async function buildIndices(distDir: URL): Promise<void> {
  const collected = await Promise.all([
    getCollection('pages'),
    getCollection('biographies'),
    getCollection('announcements'),
    getCollection('graduations'),
  ]);

  const all = collected.flat();

  const searchIndex: SearchEntry[] = all
    .filter((item) => !item.data.hideFromSearch)
    .map((item) => ({
      id: item.id,
      uuid: uuid(),
      ...item.data,
    }));

  const siteMeta: SearchEntry[] = all.map((item) => ({
    id: item.id,
    uuid: uuid(),
    ...item.data,
  }));

  const distRoot = path.dirname(fileURLToPath(distDir));
  await writeFile(
    path.join(distRoot, 'dist', 'searchIndex.json'),
    JSON.stringify(searchIndex),
  );
  await writeFile(
    path.join(distRoot, 'dist', 'siteMeta.json'),
    JSON.stringify(siteMeta),
  );
}
