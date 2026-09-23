// manifest.mjs — the rules docs.json must follow. Pure: it checks shape and
// values; build.mjs checks that the files named here exist. Unit-tested in
// tests/unit/docsPortalManifest.test.ts. The messages follow icjia-docs'
// build.js, so a broken manifest says exactly which field is wrong.
import { DATE_RE } from './dates.mjs';

export class PortalError extends Error {
  constructor(message) {
    super(message);
    this.name = 'PortalError';
  }
}

const fail = (message) => {
  throw new PortalError(message);
};

const ORIGIN_RE = /^https:\/\/[a-z0-9.-]+$/i; // an origin: no path, no trailing slash
const HTTPS_RE = /^https:\/\/\S+$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const OG_PREFIX = '/docs/assets/og/';

/** A relative path that stays inside the directory it is relative to. */
export function isSafeRelativePath(p) {
  return (
    typeof p === 'string' &&
    p.length > 0 &&
    !p.startsWith('/') &&
    !p.includes('\\') &&
    !p.includes(':') &&
    p.split('/').every((seg) => seg !== '' && seg !== '.' && seg !== '..')
  );
}

function requireFields(obj, fields, where) {
  for (const f of fields) {
    if (typeof obj[f] !== 'string' || obj[f].trim() === '') fail(`${where}.${f} is required`);
  }
}

function checkImage(value, where) {
  if (value === undefined) return;
  if (
    typeof value !== 'string' ||
    !value.startsWith(OG_PREFIX) ||
    !isSafeRelativePath(value.slice(OG_PREFIX.length))
  ) {
    fail(`${where}.image must be a path under ${OG_PREFIX}, got "${value}"`);
  }
}

export function validateManifest(manifest) {
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) {
    fail('docs.json is not an object');
  }
  const site = manifest.site ?? {};
  requireFields(site, ['title', 'description', 'url', 'image'], 'site');
  if (!ORIGIN_RE.test(site.url)) {
    fail(`site.url must be an https:// origin with no path or trailing slash, got "${site.url}"`);
  }
  checkImage(site.image, 'site');
  if (
    site.rewriteOrigins !== undefined &&
    (!Array.isArray(site.rewriteOrigins) ||
      site.rewriteOrigins.some((o) => typeof o !== 'string' || !ORIGIN_RE.test(o)))
  ) {
    fail('site.rewriteOrigins must be an array of https:// origins with no path or trailing slash');
  }
  if (!Array.isArray(manifest.sections) || manifest.sections.length === 0) {
    fail('docs.json needs a non-empty sections[] array');
  }

  const seenSections = new Set();
  manifest.sections.forEach((s, i) => {
    const where = `sections[${i}]`;
    requireFields(s, ['slug', 'title', 'description', 'category', 'source'], where);
    if (!SLUG_RE.test(s.slug)) {
      fail(`${where}.slug must be lowercase letters, digits and hyphens, got "${s.slug}"`);
    }
    // /docs/assets/ holds the portal's stylesheet, fonts and covers.
    if (s.slug === 'assets') fail(`${where}.slug "assets" is reserved for the portal's own files`);
    if (seenSections.has(s.slug)) {
      fail(`duplicate section slug "${s.slug}" — ${where} would overwrite /docs/${s.slug}/`);
    }
    seenSections.add(s.slug);
    if (s.url !== undefined && (typeof s.url !== 'string' || !HTTPS_RE.test(s.url))) {
      fail(`${where}.url must be an https:// URL (section "${s.slug}")`);
    }
    checkImage(s.image, where);
    if (!Array.isArray(s.pages) || s.pages.length === 0) {
      fail(`section "${s.slug}" needs a non-empty pages[] array`);
    }

    const seenSlugs = new Set();
    const seenFiles = new Set();
    s.pages.forEach((p, j) => {
      const at = `${where}.pages[${j}]`;
      requireFields(p, ['slug', 'title', 'description', 'file'], at);
      if (!SLUG_RE.test(p.slug)) {
        fail(`${at}.slug must be lowercase letters, digits and hyphens, got "${p.slug}"`);
      }
      if (seenSlugs.has(p.slug)) fail(`duplicate page slug "${p.slug}" in section "${s.slug}"`);
      seenSlugs.add(p.slug);
      // The source file name is also the output name, beside the section's
      // index.html: a plain .html name, unique regardless of case (two names
      // differing only in case collide on a default macOS filesystem).
      if (!/^[^/\\]+\.html$/i.test(p.file) || p.file.toLowerCase() === 'index.html') {
        fail(`${at}.file must be a plain .html file name other than index.html, got "${p.file}"`);
      }
      if (seenFiles.has(p.file.toLowerCase())) {
        fail(`duplicate page file "${p.file}" in section "${s.slug}"`);
      }
      seenFiles.add(p.file.toLowerCase());

      if (p.badge !== undefined) {
        if (p.badge !== 'latest-week') fail(`${at}.badge must be "latest-week", got "${p.badge}"`);
        if (p.date !== undefined) {
          fail(`${at} has badge "latest-week", so its date comes from the document — remove "date"`);
        }
      } else if (typeof p.date !== 'string' || !DATE_RE.test(p.date)) {
        fail(`${at}.date must be YYYY-MM-DD, got "${p.date}"`);
      }
      if (p.download !== undefined && (!isSafeRelativePath(p.download) || !/\.docx$/i.test(p.download))) {
        fail(`${at}.download must be a relative path to a .docx file, got "${p.download}"`);
      }
      if (p.companions !== undefined) {
        if (!Array.isArray(p.companions)) fail(`${at}.companions must be an array`);
        for (const c of p.companions) {
          if (!isSafeRelativePath(c)) {
            fail(`${at}.companions entry "${c}" must be a relative path inside the section's source`);
          }
          if (c.toLowerCase() === 'index.html') {
            fail(`${at}.companions entry "${c}" must not be index.html — it would replace the section's landing page`);
          }
        }
      }
      if (p.category !== undefined && (typeof p.category !== 'string' || !p.category.trim())) {
        fail(`${at}.category must be a non-empty string`);
      }
      checkImage(p.image, at);
    });
  });
}
