// src/lib/archive.ts
//
// The `isArchived` toggle (Week 8). Every collection type in the CMS carries a
// boolean `isArchived`, default false. An entry switched to true leaves its
// normal place on the site and is kept, in full and dated, on /archive/.
//
// HOW ARCHIVED MATERIAL IS REACHED (September 24, 2026). The archive is for
// reference: IDS's workbook defines ARCHIVE as "moved to an archive location
// and labeled with a dated 'archived content' banner", and the DOJ Title II
// rule exempts archived web content that is kept only for reference and left
// unchanged, provided a copy is made available on request. So /archive/ is
// not linked from anywhere, not in the sitemap, not indexed and not in site
// search. An archived entry's old address, and its card in a list, say that
// it is archived, since when, and to ask for it by emailing
// cja.info@illinois.gov with the page's address — the Contact page's
// published address.

import { formatDateShort } from './dateFormat';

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
 * The date an archived entry shows ("Sep 23, 2026") on its old address, its
 * list card and /archive/. IDS's definition of ARCHIVE asks for a *dated*
 * "archived content" banner.
 *
 * The CMS keeps no separate archive date, and needs none: switching
 * `isArchived` on is itself a save, so the entry's `updatedAt` is the day it
 * was archived. The date holds because archived material is left as it was —
 * the DOJ Title II rule's archived-content exception depends on exactly that —
 * and if someone does edit an archived entry, the date moving with the edit is
 * the honest outcome. Blank when there is no usable date, and the notices then
 * just say "archived".
 */
export function archivedDate(updatedAt: string | null | undefined): string {
  if (!updatedAt || Number.isNaN(new Date(updatedAt).getTime())) return '';
  return formatDateShort(updatedAt);
}

/** The live site, for the full address people quote when they ask. */
export const LIVE_SITE = 'https://i2i.illinois.gov';

/** Where archived material is asked for: the Contact page's published address. */
export const ARCHIVE_REQUEST_EMAIL = 'cja.info@illinois.gov';

/** A path's full address on the live site. */
export function liveAddress(path: string): string {
  return `${LIVE_SITE}${path}`;
}

/**
 * A mailto: link asking for an archived page, with the page's full address
 * already in the message — the one thing the request needs.
 */
export function archiveRequestMailto(address: string): string {
  const subject = 'Request for an archived i2i web page';
  const body = `Please send me the archived page at this address:\n${address}\n\nFormat I need (optional):`;
  return `mailto:${ARCHIVE_REQUEST_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** A list is archived as a whole only when it has entries and all are archived. */
export function allArchived(entries: { data: { archived?: boolean } }[]): boolean {
  return entries.length > 0 && entries.every((e) => e.data.archived === true);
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
