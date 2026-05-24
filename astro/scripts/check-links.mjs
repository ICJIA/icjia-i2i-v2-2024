// scripts/check-links.mjs
// Crawl every dist/**/index.html, extract hrefs, classify, and report
// broken links. Adapted from adultredeploy-client-next (different mount:
// adultredeploy is at /adultredeploy/*, i2i is at the origin root).
//
//   Internal hrefs (/...)            -> checked against the filesystem
//   Self-origin absolute (i2i.illinois.gov/...) -> treated as internal
//   External http[s]://...           -> HEAD-checked (GET fallback on 405)
//   #anchor, mailto:, tel:           -> skipped
//
// Usage (after `pnpm build`):
//   pnpm check:links                 # internal + external
//   pnpm check:links -- --internal-only
//   pnpm check:links -- --external-only

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.resolve(ROOT, 'dist');
const SELF_ORIGIN = 'https://i2i.illinois.gov';
const CONCURRENCY = 12;
const TIMEOUT_MS = 12_000;

const args = new Set(process.argv.slice(2));
const skipExternal = args.has('--internal-only');
const skipInternal = args.has('--external-only');

// --- 1. Find every HTML file under dist/ ---------------------------------
async function walkHtml(dir, out = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name.startsWith('_') || e.name === 'pagefind') continue;
      await walkHtml(p, out);
    } else if (e.name.endsWith('.html')) {
      out.push(p);
    }
  }
  return out;
}

// --- 2. Extract hrefs from each file -------------------------------------
// Skip <link rel="preconnect|preload|...|icon|manifest"> — those are network
// hints / metadata, not navigable URLs, and CDN root hosts often 404 on /.
const LINK_RX = /<link\b([^>]*)>/gi;
const ANCHOR_RX = /<(a|area)\b([^>]*)>/gi;
const HREF_ATTR = /\bhref=("|')([^"']+)\1/i;
const REL_ATTR = /\brel=("|')([^"']+)\1/i;
// canonical / alternate are SEO metadata, not navigable URLs. The 404 page
// (served at /404.html by Netlify) emits canonical=/404/, which doesn't
// resolve to a directory on disk. Treat them as hints.
const HINT_RELS = new Set([
  'preconnect', 'preload', 'prefetch', 'dns-prefetch',
  'modulepreload', 'icon', 'apple-touch-icon', 'manifest',
  'canonical', 'alternate',
]);

function decode(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

async function extractHrefs(file) {
  const html = await fs.readFile(file, 'utf8');
  const hrefs = new Set();
  for (const m of html.matchAll(LINK_RX)) {
    const attrs = m[1];
    const hrefM = attrs.match(HREF_ATTR);
    const relM = attrs.match(REL_ATTR);
    if (!hrefM) continue;
    const rels = relM ? relM[2].split(/\s+/).map((r) => r.toLowerCase()) : [];
    if (rels.some((r) => HINT_RELS.has(r))) continue;
    hrefs.add(decode(hrefM[2]));
  }
  for (const m of html.matchAll(ANCHOR_RX)) {
    const hrefM = m[2].match(HREF_ATTR);
    if (hrefM) hrefs.add(decode(hrefM[2]));
  }
  return [...hrefs];
}

// --- 3. Classify hrefs ---------------------------------------------------
function classify(href) {
  if (!href || href.startsWith('#')) return { type: 'skip' };
  if (href.startsWith('mailto:') || href.startsWith('tel:')) {
    return { type: 'skip' };
  }
  if (href.startsWith('javascript:')) return { type: 'skip' };
  // Absolute URL back at our own origin -> filesystem check, not network.
  if (href.startsWith(`${SELF_ORIGIN}/`) || href === SELF_ORIGIN) {
    return { type: 'internal', path: href.slice(SELF_ORIGIN.length) || '/' };
  }
  if (/^https?:\/\//i.test(href)) return { type: 'external', url: href };
  if (href.startsWith('//')) return { type: 'external', url: 'https:' + href };
  if (href.startsWith('/')) return { type: 'internal', path: href };
  return { type: 'relative', path: href };
}

// --- 4. Internal-href resolver -------------------------------------------
// Maps "/program-overview/" -> "dist/program-overview/" (dir exists) or
// "dist/program-overview/index.html". Bare paths like "/favicon.ico" match
// directly. fs.stat succeeds for both files and dirs — Netlify serves a
// dir's index.html automatically, so a dir match counts as a valid link.
//
// decodeURIComponent guards against future content slugs that contain
// non-ASCII characters or spaces; current slugs are all slugify-d ASCII
// but the cost of the decode is trivial.
//
// Image assets (<img src>, <img srcset>, <source srcset>) are intentionally
// NOT scanned here. Astro's <Image> imports the file at build time —
// `import x from '~/assets/missing.png'` fails the build outright, so a
// stale import can't reach dist/. Adding a srcset parser would just
// duplicate that check.
async function exists(p) {
  try { await fs.stat(p); return true; } catch { return false; }
}

async function checkInternal(hrefPath) {
  let rel;
  try {
    rel = decodeURIComponent(hrefPath.replace(/[?#].*$/, ''));
  } catch {
    // Malformed URL encoding — treat as the raw string.
    rel = hrefPath.replace(/[?#].*$/, '');
  }
  if (rel === '' || rel === '/') return exists(path.join(DIST, 'index.html'));
  const direct = path.join(DIST, rel);
  if (await exists(direct)) return true;
  const asDir = path.join(DIST, rel, 'index.html');
  if (await exists(asDir)) return true;
  const asHtml = path.join(DIST, `${rel}.html`);
  if (await exists(asHtml)) return true;
  return false;
}

// --- 5. External-href HEAD checker ---------------------------------------
// Use a real browser UA — many .gov and CDN hosts reject default Node UA.
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 '
  + '(KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36';

async function fetchWithTimeout(url, method) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, {
      method,
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'user-agent': UA,
        accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'accept-language': 'en-US,en;q=0.9',
      },
    });
  } finally {
    clearTimeout(t);
  }
}

async function checkExternal(url) {
  try {
    let res = await fetchWithTimeout(url, 'HEAD');
    // Some hosts reject HEAD. Retry as GET for ambiguous status codes.
    if (!res.ok && [400, 403, 405, 501].includes(res.status)) {
      res = await fetchWithTimeout(url, 'GET');
    }
    return { ok: res.ok, status: res.status };
  } catch (err) {
    return { ok: false, status: 0, error: err.code || err.message };
  }
}

// --- 6. Main -------------------------------------------------------------
async function main() {
  if (!(await exists(DIST))) {
    console.error(`check-links: ${DIST} not found — run \`pnpm build\` first.`);
    process.exit(2);
  }

  const files = await walkHtml(DIST);
  console.log(`Scanning ${files.length} HTML files in ${path.relative(ROOT, DIST)}...`);

  const pageHrefs = new Map();
  const allHrefs = new Map(); // href -> first page that used it

  for (const file of files) {
    const hrefs = await extractHrefs(file);
    pageHrefs.set(file, hrefs);
    for (const h of hrefs) {
      if (!allHrefs.has(h)) allHrefs.set(h, file);
    }
  }

  const internal = new Map();
  const external = new Set();
  for (const [href] of allHrefs) {
    const c = classify(href);
    if (c.type === 'internal') {
      if (!internal.has(c.path)) internal.set(c.path, href);
    }
    if (c.type === 'external') external.add(c.url);
  }

  console.log(
    `Found ${allHrefs.size} unique hrefs — `
    + `${internal.size} internal, ${external.size} external`,
  );

  const brokenInternal = [];
  const brokenExternal = [];

  if (!skipInternal) {
    console.log('\nChecking internal links...');
    for (const [resolvedPath, originalHref] of internal) {
      if (!(await checkInternal(resolvedPath))) {
        brokenInternal.push({
          href: originalHref,
          source: allHrefs.get(originalHref),
        });
      }
    }
    console.log(`  ${brokenInternal.length} broken internal link(s)`);
  }

  if (!skipExternal) {
    console.log(`\nChecking ${external.size} external links (concurrency ${CONCURRENCY})...`);
    const queue = [...external];
    let done = 0;
    async function worker() {
      while (queue.length) {
        const url = queue.shift();
        const res = await checkExternal(url);
        done++;
        if (!res.ok) {
          brokenExternal.push({
            url,
            status: res.status,
            error: res.error,
            source: allHrefs.get(url),
          });
          process.stdout.write(`  [${done}/${external.size}] BROKEN ${res.status || res.error}: ${url}\n`);
        } else if (done % 25 === 0) {
          process.stdout.write(`  [${done}/${external.size}]\n`);
        }
      }
    }
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    console.log(`  ${brokenExternal.length} broken external link(s)`);
  }

  // --- 7. Report ---------------------------------------------------------
  const distRel = (p) => path.relative(DIST, p);

  console.log('\n========== BROKEN LINK REPORT ==========');
  if (brokenInternal.length) {
    console.log(`\nINTERNAL (${brokenInternal.length}):`);
    for (const b of brokenInternal) {
      console.log(`  ${b.href}\n    first seen in dist/${distRel(b.source)}`);
    }
  }
  if (brokenExternal.length) {
    console.log(`\nEXTERNAL (${brokenExternal.length}):`);
    const groups = new Map();
    for (const b of brokenExternal) {
      const key = b.status || b.error || 'unknown';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(b);
    }
    for (const [key, items] of [...groups.entries()].sort()) {
      console.log(`\n  [${key}] (${items.length})`);
      for (const b of items.slice(0, 20)) {
        console.log(`    ${b.url}\n      seen in dist/${distRel(b.source)}`);
      }
      if (items.length > 20) {
        console.log(`    ... and ${items.length - 20} more`);
      }
    }
  }
  if (!brokenInternal.length && !brokenExternal.length) {
    console.log('\nNo broken links detected.');
  }

  // Internal breakage fails the run; external breakage warns but exits 0
  // (3rd-party rot is real, often out of our control). To fail on external
  // too, change the next line to: brokenInternal.length || brokenExternal.length
  process.exit(brokenInternal.length ? 1 : 0);
}

main().catch((err) => {
  console.error('check-links: unexpected error:', err);
  process.exit(2);
});
