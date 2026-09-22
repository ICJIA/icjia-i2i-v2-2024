// /archive/manifest.json — the list of archived entries and the addresses they
// vacated. Read by the sitemap filter in astro.config.ts (a placeholder page is
// noindex, so it must not be advertised) and by the build tests.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { archiveAnchor, type ArchiveKind } from '~/lib/archive';

interface ArchivedRow {
  kind: ArchiveKind;
  slug: string;
  title: string;
  /** The address the entry vacated; it now shows an archived notice. */
  path: string;
  anchor: string;
}

export const GET: APIRoute = async () => {
  const [pages, announcements, spotlights, graduations, bios] = await Promise.all([
    getCollection('pages'),
    getCollection('announcements'),
    getCollection('spotlights'),
    getCollection('graduations'),
    getCollection('biographies'),
  ]);
  const rows: ArchivedRow[] = [];
  const add = (kind: ArchiveKind, slug: string, title: string, path: string) =>
    rows.push({ kind, slug, title, path, anchor: archiveAnchor(kind, slug) });

  for (const p of pages) if (p.data.archived) add('page', p.data.slug, p.data.title, `${p.data.path}/`.replace(/\/\/$/, '/'));
  for (const a of announcements) if (a.data.archived) add('announcement', a.data.slug, a.data.title, `/announcements/${a.data.slug}/`);
  for (const s of spotlights) if (s.data.archived) add('spotlight', s.data.slug, s.data.title, `/spotlights/${s.data.slug}/`);
  for (const g of graduations) if (g.data.archived) add('graduation', g.data.slug, g.data.title, `/graduations/${g.data.slug}/`);
  for (const b of bios) if (b.data.archived) add('biography', b.data.slug, b.data.title, `/biographies/${b.data.slug}/`);

  return new Response(JSON.stringify({ archived: rows }, null, 1), {
    headers: { 'Content-Type': 'application/json' },
  });
};
