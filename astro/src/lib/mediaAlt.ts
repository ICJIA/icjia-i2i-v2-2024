// src/lib/mediaAlt.ts
//
// Alt text for CMS images comes from ONE place: the "alternative text" field
// on the file in Strapi's media library. Editors write it there once, and every
// place the site shows that file reads it — content collections fetch the field
// with their media relations (see content.config.ts), and this module serves
// the paths that only know a URL: the resource cards, the Contact hero, and
// images inside CMS markdown bodies.
//
// The 2026-09-22 audit found 0 of 96 library images had the field filled in,
// so the site was composing alt text from titles ("<org> logo", "photo 3 of
// 7"). All 96 now carry a written description, and the site prefers it.

import { strapiQuery } from './strapi';

export interface MediaLibraryFile {
  id: string;
  name: string;
  /** Strapi's file hash — the stable part of every URL for the file. */
  hash: string;
  url: string;
  alternativeText: string | null;
  caption: string | null;
}

interface UploadFileRow {
  id: string;
  attributes: Omit<MediaLibraryFile, 'id'>;
}

let libraryPromise: Promise<Map<string, MediaLibraryFile>> | null = null;

/**
 * The whole media library, keyed by file hash. Loaded once per build through
 * the same GraphQL endpoint the content collections use (`uploadFiles` is a
 * public read on this Strapi). A CMS outage degrades to an empty map, so
 * pages fall back to their own alt text instead of failing the build.
 */
export function loadMediaLibrary(): Promise<Map<string, MediaLibraryFile>> {
  libraryPromise ??= (async () => {
    const map = new Map<string, MediaLibraryFile>();
    try {
      const rows = await strapiQuery<UploadFileRow>(
        'uploadFiles',
        `{ uploadFiles(pagination: { limit: 1000 }) {
             data { id attributes { name hash url alternativeText caption } }
           } }`,
      );
      for (const row of rows) map.set(row.attributes.hash, { id: row.id, ...row.attributes });
    } catch (err) {
      console.warn(
        '[mediaAlt] could not load the media library — alt text falls back to page defaults:',
        err instanceof Error ? err.message : err,
      );
    }
    return map;
  })();
  return libraryPromise;
}

/**
 * The file hash inside any Strapi upload URL. Format variants carry a size
 * prefix (`thumbnail_<hash>.jpg`, `small_…`, `medium_…`, `large_…`), which is
 * stripped so every variant resolves to the same library entry.
 */
export function mediaHashFromUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const base = url.split(/[?#]/)[0]?.split('/').pop() ?? '';
  const stem = base.replace(/\.[A-Za-z0-9]+$/, '');
  const hash = stem.replace(/^(?:thumbnail|small|medium|large)_/, '');
  return hash || null;
}

/** Media-library alt text for a CMS URL, or undefined when the file has none. */
export async function mediaAltForUrl(url: string | null | undefined): Promise<string | undefined> {
  const hash = mediaHashFromUrl(url);
  if (!hash) return undefined;
  const alt = (await loadMediaLibrary()).get(hash)?.alternativeText?.trim();
  return alt || undefined;
}

/**
 * The one precedence rule for an image's alt text:
 * media-library alternative text → the file's caption → the page's fallback.
 */
export function cmsAlt(
  media: { alternativeText?: string | null; caption?: string | null } | null | undefined,
  fallback: string,
): string {
  return media?.alternativeText?.trim() || media?.caption?.trim() || fallback;
}

/**
 * The visible caption for a picture: the media library's caption field when
 * an editor has written one, otherwise the alt text (which the caller has
 * already resolved). Every picture on the site shows one under it.
 */
export function cmsCaption(
  media: { caption?: string | null } | null | undefined,
  alt: string,
): string {
  return media?.caption?.trim() || alt;
}

/** The media library's caption for a hard-coded CMS URL, if an editor wrote one. */
export async function mediaCaptionForUrl(url: string): Promise<string | undefined> {
  const hash = mediaHashFromUrl(url);
  if (!hash) return undefined;
  const caption = (await loadMediaLibrary()).get(hash)?.caption?.trim();
  return caption || undefined;
}
