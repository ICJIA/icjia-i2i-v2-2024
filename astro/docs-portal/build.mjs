// build.mjs — generate the /docs/ documentation portal from docs.json.
//
// A port of ICJIA/icjia-docs build.js; README.md beside this file explains
// the portal. `pnpm build` runs this before `astro build`, and Astro copies
// public/ into dist/ untouched — so the portal deploys with the site without
// being part of it: no Astro layout, no Tailwind, not in the sitemap, not in
// site search.
//
// NEVER ON THE LIVE SITE. Netlify's build of main (i2i.illinois.gov) runs
// with CONTEXT=production; there this removes public/docs/ and writes nothing
// (docs/v3/MERGE-CHECKLIST.md §7).
//
// Run from astro/:  node docs-portal/build.mjs   (or: pnpm docs:portal)

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { latestWeek } from './lib/dates.mjs';
import { PortalError, validateManifest } from './lib/manifest.mjs';
import { docMain, homeMain, renderLayout, sectionMain } from './lib/render.mjs';
import { outlineSections, prepareReport, splitTitleBlock } from './lib/transform.mjs';

const PORTAL_DIR = path.dirname(fileURLToPath(import.meta.url));
const ASSET_PREFIX = '/docs/assets/';

// What the guard reads as text; everything else (Word, PNG, zip, fonts) is binary.
const TEXT_EXT = new Set(['.html', '.md', '.json', '.csv', '.txt']);
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;

/** Every file under `dir`, as sorted paths relative to it, with forward slashes. */
function listFiles(dir, prefix = '') {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory() ? listFiles(path.join(dir, e.name), `${prefix}${e.name}/`) : [`${prefix}${e.name}`],
    )
    .sort();
}

/**
 * What a section publishes, and nothing more: its pages (rendered, not
 * copied), their downloads and their companions. Returns the files to
 * copy and the set of every published path, which link repointing consults.
 */
function sectionFiles(section, sourceDir) {
  const copies = new Map(); // path relative to /docs/<slug>/ → absolute source path
  const published = new Set();
  const taken = new Map([['index.html', null]]); // lower-cased path → source; the landing page owns index.html

  // Publishing the same file twice (a download that also sits inside a
  // companion directory, like the assessment's all-tables.zip) is fine; two
  // different files at one address is not.
  const claim = (rel, src, label, copy = true) => {
    const key = rel.toLowerCase();
    if (taken.has(key)) {
      if (taken.get(key) === src) return;
      throw new PortalError(`${label} would overwrite /docs/${section.slug}/${rel}`);
    }
    taken.set(key, src);
    published.add(rel);
    if (copy) copies.set(rel, src); // report pages are rendered, not copied
  };
  const need = (rel, label) => {
    const abs = path.join(sourceDir, rel);
    if (!fs.existsSync(abs)) throw new PortalError(`${label} not found: ${path.join(section.source, rel)}`);
    return abs;
  };

  for (const p of section.pages) {
    const at = `page "${section.slug}/${p.slug}"`;
    claim(p.file, need(p.file, `${at} file`), `${at} file`, false);
    for (const d of p.downloads ?? []) claim(d.file, need(d.file, `${at} download`), `${at} download`);
    for (const c of p.companions ?? []) {
      const abs = need(c, `${at} companion`);
      const entries = fs.statSync(abs).isDirectory()
        ? listFiles(abs).map((f) => [`${c}/${f}`, path.join(abs, f)])
        : [[c, abs]];
      for (const [rel, src] of entries) claim(rel, src, `${at} companion`);
    }
  }
  return { copies, published };
}

/**
 * The last check before the portal can ship to a public, unauthenticated
 * audience. No published HTML may contain a script: the site's CSP would
 * block it anyway, and this says so at build time instead of in a browser
 * console. No published text may contain an email address: the portal is
 * public, and this is the backstop behind the manifest's allowlist, which
 * keeps docs/v3's working files unpublished. MERGE-CHECKLIST.md named state
 * employees by address until 2026-09-24, when they were taken out so that it
 * could be published.
 */
function guard(outDir, files) {
  const problems = [];
  for (const rel of files) {
    const ext = path.extname(rel).toLowerCase();
    if (!TEXT_EXT.has(ext)) continue;
    const text = fs.readFileSync(path.join(outDir, rel), 'utf8');
    if (ext === '.html' && /<script\b/i.test(text)) problems.push(`${rel}: contains a <script>`);
    const email = EMAIL_RE.exec(text);
    if (email) problems.push(`${rel}: contains an email address (${email[0]})`);
  }
  if (problems.length) throw new PortalError(`refusing to publish:\n  ${problems.join('\n  ')}`);
}

export function generate({
  portalDir = PORTAL_DIR,
  outDir,
  context = process.env.CONTEXT,
  ignoreContext = false,
  log = console.log,
} = {}) {
  const out = outDir ?? path.resolve(portalDir, '..', 'public', 'docs');
  fs.rmSync(out, { recursive: true, force: true });
  if (context === 'production' && !ignoreContext) {
    log('docs portal: skipped — production build (CONTEXT=production). /docs/ is published on the v3 preview only.');
    return { skipped: true, files: [] };
  }

  const manifest = JSON.parse(fs.readFileSync(path.join(portalDir, 'docs.json'), 'utf8'));
  validateManifest(manifest);
  const { site } = manifest;
  const origins = site.rewriteOrigins ?? [];

  /** A cover path from the manifest, checked against docs-portal/assets/. */
  const asset = (webPath, label) => {
    if (!fs.existsSync(path.join(portalDir, 'assets', webPath.slice(ASSET_PREFIX.length)))) {
      throw new PortalError(`${label} not found: ${webPath}`);
    }
  };
  asset(site.image, 'site image');

  // Read every report, date it and settle what each section publishes before
  // writing anything, so a bad manifest leaves no half-built portal.
  const sections = manifest.sections.map((s) => {
    const sourceDir = path.resolve(portalDir, s.source);
    if (!fs.existsSync(sourceDir)) throw new PortalError(`section "${s.slug}" source not found: ${s.source}`);
    if (s.image) asset(s.image, `section "${s.slug}" image`);
    const { copies, published } = sectionFiles(s, sourceDir);
    const pages = s.pages.map((p) => {
      if (p.image) asset(p.image, `page "${s.slug}/${p.slug}" image`);
      const html = fs.readFileSync(path.join(sourceDir, p.file), 'utf8');
      const week = p.badge === 'latest-week' ? latestWeek(html) : null;
      if (p.badge === 'latest-week' && !week) {
        throw new PortalError(`page "${s.slug}/${p.slug}" has badge "latest-week", but ${p.file} names no diary week`);
      }
      return {
        ...p,
        html,
        week: week ? week.label : null,
        downloads: (p.downloads ?? []).map((d) => ({
          kind: d.kind,
          href: d.file,
          bytes: fs.statSync(path.join(sourceDir, d.file)).size,
        })),
      };
    });
    // A section is as fresh as its most recently updated report.
    const date = pages.reduce((max, p) => (p.updated > max ? p.updated : max), '0000-00-00');
    return { ...s, copies, published, pages, date };
  });

  const layout = fs.readFileSync(path.join(portalDir, 'layout.html'), 'utf8');
  const css = fs.readFileSync(path.join(portalDir, 'styles.css'), 'utf8');
  // In the stylesheet URL, so a deploy never renders against an older cached
  // stylesheet — the hazard icjia-docs' ?v= guards against.
  const cssVersion = crypto.createHash('sha256').update(css).digest('hex').slice(0, 10);
  const year = new Date().getFullYear();
  const emit = (rel, fields) => {
    const abs = path.join(out, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, renderLayout(layout, { ...fields, year, cssVersion, siteUrl: site.url }));
  };

  emit('index.html', {
    title: site.title,
    description: site.description,
    canonical: `${site.url}/docs/`,
    ogImage: `${site.url}${site.image}`,
    main: homeMain(site, sections),
  });

  for (const s of sections) {
    emit(`${s.slug}/index.html`, {
      title: `${s.title} · ${site.title}`,
      description: s.description,
      canonical: `${site.url}/docs/${s.slug}/`,
      ogImage: `${site.url}${s.image ?? site.image}`,
      main: sectionMain(s),
    });
    // The report, with its title block lifted to the top and its sections
    // outlined for the tiles.
    const reportMain = (sec, pg) => {
      const { title, rest } = splitTitleBlock(prepareReport(pg.html, { origins, published: sec.published }));
      const { html: body, sections: outline } = outlineSections(rest);
      return docMain(sec, pg, { titleBlock: title, body, sections: outline });
    };
    for (const p of s.pages) {
      emit(`${s.slug}/${p.file}`, {
        title: `${p.title} · ${s.title}`,
        description: p.description,
        canonical: `${site.url}/docs/${s.slug}/${p.file}`,
        ogImage: `${site.url}${p.image ?? s.image ?? site.image}`,
        main: reportMain(s, p),
      });
    }
    for (const [rel, src] of s.copies) {
      const dest = path.join(out, s.slug, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(src, dest);
    }
  }

  // The portal's own files: fonts, logo, covers, and the stylesheet.
  fs.cpSync(path.join(portalDir, 'assets'), path.join(out, 'assets'), { recursive: true });
  fs.writeFileSync(path.join(out, 'assets', 'portal.css'), css);

  const files = listFiles(out);
  try {
    guard(out, files);
  } catch (err) {
    fs.rmSync(out, { recursive: true, force: true });
    throw err;
  }

  const docs = sections.reduce((n, s) => n + s.pages.length, 0);
  log(
    `✓ docs portal: ${sections.length} section${sections.length === 1 ? '' : 's'} · ` +
      `${docs} document${docs === 1 ? '' : 's'} · ${files.length} files → ${path.relative(process.cwd(), out) || out}`,
  );
  return { skipped: false, files };
}

// Run as a script; stay quiet when imported by the tests.
//   --out <dir>        write the portal there instead of astro/public/docs/
//   --ignore-context   build even when CONTEXT=production. For the password-
//                      protected docs site (docs/v3/publish.sh): its production
//                      branch IS v3. The skip exists for the i2i site, whose
//                      production is i2i.illinois.gov.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const at = args.indexOf('--out');
  try {
    generate({
      outDir: at > -1 ? path.resolve(args[at + 1]) : undefined,
      ignoreContext: args.includes('--ignore-context'),
    });
  } catch (err) {
    if (!(err instanceof PortalError)) throw err;
    console.error(`\n✗ docs portal: ${err.message}\n`);
    process.exit(1);
  }
}
