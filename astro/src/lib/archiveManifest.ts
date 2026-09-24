// src/lib/archiveManifest.ts
//
// What is archived, read once from the CMS collections: every archived entry
// and the address it vacated, plus the list pages vacated because everything
// on them is archived. /archive/manifest.json publishes it; the sitemap filter
// (astro.config.ts), site search, the menu and the Resources page read it.

import { getCollection } from 'astro:content';
import { allArchived, archiveAnchor, type ArchiveKind } from './archive';

export interface ArchivedRow {
  kind: ArchiveKind;
  slug: string;
  title: string;
  /** The address the entry vacated; it now shows an archived notice. */
  path: string;
  anchor: string;
  /** The entry's `updatedAt`: the day it was archived. */
  archivedOn: string | null;
}

export interface VacatedRow {
  title: string;
  /** A list page whose every entry is archived; it now shows an archived notice. */
  path: string;
  /** The latest of its entries' archive dates. */
  archivedOn: string | null;
}

const latest = (dates: (string | null | undefined)[]): string | null =>
  dates.filter((d): d is string => !!d).sort().at(-1) ?? null;

export async function archiveManifest(): Promise<{ archived: ArchivedRow[]; vacated: VacatedRow[] }> {
  const [pages, announcements, spotlights, graduations, bios] = await Promise.all([
    getCollection('pages'),
    getCollection('announcements'),
    getCollection('spotlights'),
    getCollection('graduations'),
    getCollection('biographies'),
  ]);
  const archived: ArchivedRow[] = [];
  const add = (kind: ArchiveKind, slug: string, title: string, path: string, archivedOn?: string | null) =>
    archived.push({ kind, slug, title, path, anchor: archiveAnchor(kind, slug), archivedOn: archivedOn ?? null });

  for (const p of pages) if (p.data.archived) add('page', p.data.slug, p.data.title, `${p.data.path}/`.replace(/\/\/$/, '/'), p.data.updatedAt);
  for (const a of announcements) if (a.data.archived) add('announcement', a.data.slug, a.data.title, `/announcements/${a.data.slug}/`, a.data.updatedAt);
  for (const s of spotlights) if (s.data.archived) add('spotlight', s.data.slug, s.data.title, `/spotlights/${s.data.slug}/`, s.data.updatedAt);
  for (const g of graduations) if (g.data.archived) add('graduation', g.data.slug, g.data.title, `/graduations/${g.data.slug}/`, g.data.updatedAt);
  for (const b of bios) if (b.data.archived) add('biography', b.data.slug, b.data.title, `/biographies/${b.data.slug}/`, b.data.updatedAt);

  // The graduations page holds nothing but graduations, so when all of them
  // are archived the page is archived too (IDS workbook, Page Inventory row
  // 18), and it comes back by itself when a new one is published. Announcements
  // is not treated this way: it stays Active for new posts (row 2).
  const vacated: VacatedRow[] = [];
  if (allArchived(graduations)) {
    vacated.push({
      title: 'Cohort Graduations',
      path: '/graduations/',
      archivedOn: latest(graduations.map((g) => g.data.updatedAt)),
    });
  }
  return { archived, vacated };
}

/** Every address that now shows an archived notice. */
export async function archivedAddresses(): Promise<Set<string>> {
  const { archived, vacated } = await archiveManifest();
  return new Set([...archived, ...vacated].map((r) => r.path));
}
