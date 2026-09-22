// src/lib/archive.ts
//
// The `isArchived` toggle (Week 8). Every collection type in the CMS carries a
// boolean `isArchived`, default false. An entry switched to true leaves its
// normal place on the site — its old address and its card in any list show an
// "archived" notice instead — and is listed, in full, on /archive/.
//
// WHY A PAGE AND NOT A DELETE: accessibility and continuity. Archived material
// is still public record. A bookmarked link, a search result or a screen-reader
// user must still be able to reach every word of it, from one predictable
// place, without hunting.

export type ArchiveKind =
  | 'page'
  | 'announcement'
  | 'spotlight'
  | 'graduation'
  | 'biography'
  | 'cohort';

export const ARCHIVE_PATH = '/archive/';

/** Reader-facing name of each kind, for chips and the archive's contents list. */
export const ARCHIVE_KIND_LABEL: Record<ArchiveKind, string> = {
  page: 'Page',
  announcement: 'Announcement',
  spotlight: 'Cohort Spotlight',
  graduation: 'Graduation',
  biography: 'Team member',
  cohort: 'Cohort',
};

/** Display order on /archive/: the things people look for most, first. */
export const ARCHIVE_KIND_ORDER: ArchiveKind[] = [
  'page',
  'announcement',
  'spotlight',
  'graduation',
  'biography',
  'cohort',
];

/** Element id of an entry on /archive/ — stable, so old links keep working. */
export function archiveAnchor(kind: ArchiveKind, slug: string): string {
  return `${kind}-${slug}`;
}

/** Where an archived entry now lives, as a link target. */
export function archiveHref(kind: ArchiveKind, slug: string): string {
  return `${ARCHIVE_PATH}#${archiveAnchor(kind, slug)}`;
}

/**
 * `isArchived` as Strapi reports it. Rows saved before the field existed come
 * back as null, and a CMS that does not have the field yet yields undefined,
 * so only a literal true archives anything.
 */
export function isArchived(value: unknown): boolean {
  return value === true;
}

/**
 * Build-time preview switch, for checking the archive flow before the CMS
 * field exists (or before anyone has used it):
 *
 *   ARCHIVE_FORCE=spotlight:equiticity,announcement:i2i-team-growth pnpm build
 *
 * Never set on Netlify. It is read here rather than in the CMS loader so the
 * real field always wins when present.
 */
export function forcedArchive(kind: ArchiveKind, slug: string): boolean {
  const raw = process.env['ARCHIVE_FORCE'];
  if (!raw) return false;
  return raw
    .split(',')
    .map((s) => s.trim())
    .includes(`${kind}:${slug}`);
}
