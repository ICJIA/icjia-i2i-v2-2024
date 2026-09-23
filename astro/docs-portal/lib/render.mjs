// render.mjs — the portal's markup: cards, the portal home, a section's
// landing page, the wrapped report page, and the layout fill. Pure;
// unit-tested in tests/unit/docsPortalRender.test.ts.
//
// Ported from ICJIA/icjia-docs build.js. The card markup and its accessibility
// reasoning are unchanged; differences are noted where they happen.
import { formatDate } from './dates.mjs';

export const esc = (s) =>
  String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

export const escAttr = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );

/** Deterministic navy-blue hue (200–259), so each placeholder cover differs slightly. */
export function hueFrom(seed) {
  let h = 0;
  for (const ch of String(seed)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return 200 + (h % 60);
}

/** A short monogram: a short slug as-is, otherwise the initials of the title. */
export function monogram(str) {
  const words = String(str).trim().split(/\s+/);
  if (words.length === 1) return words[0].length <= 4 ? words[0] : words[0].slice(0, 3);
  return words.slice(0, 3).map((w) => w[0]).join('').toUpperCase();
}

/** 372297 → "364 KB" (1024-based and rounded, as Finder shows it). */
export function formatBytes(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

// Inline icons carry width and height, so they stay small even before the
// stylesheet loads. icjia-docs once shipped unsized icons that rendered
// page-sized for visitors holding a stale cached stylesheet.
const ARROW =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>';
const DOWNLOAD =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>';

const SEP = '<span class="breadcrumb__sep" aria-hidden="true">/</span>';

/**
 * A title that links to a website in a new tab. The visually hidden suffix
 * tells screen readers about the new tab; visually the affordance is a quiet
 * underline (CSS), not an icon. <wbr> after each slash lets an address break at
 * the path on a phone.
 */
export function siteTitleLink(url, title, className) {
  return (
    `<a class="${className}" href="${escAttr(url)}" target="_blank" rel="noopener noreferrer">` +
    `${esc(title).replace(/\//g, '/<wbr>')}<span class="u-visually-hidden"> (opens the site in a new tab)</span></a>`
  );
}

/** A card cover: the manifest's image, or a generated placeholder. */
export function coverHtml({ imageSrc, monogramText, stampText, seed }) {
  if (imageSrc) {
    return (
      `<div class="doc-card__cover"><img src="${escAttr(imageSrc)}" alt="" width="1072" height="563" ` +
      `decoding="async" /></div>`
    );
  }
  return (
    `<div class="doc-card__cover doc-card__cover--placeholder" style="--ph-hue:${hueFrom(seed)}" aria-hidden="true">` +
    `<span class="doc-card__stamp">${esc(stampText)}</span>` +
    `<span class="doc-card__monogram">${esc(monogramText)}</span></div>`
  );
}

/**
 * One card. The date badge sits outside the cover, because a placeholder
 * cover is aria-hidden and the date must stay in the accessibility tree; a
 * week label is text, not a <time>. The CTA's ::after stretches over the whole
 * card, so the card holds one link — plus, on section cards, the site-title
 * link, which the CSS lifts above that overlay. `level` is 3 under a category
 * heading and 2 without one, so heading levels never skip.
 */
export function cardHtml({ href, cover, eyebrow, badge, title, summary, titleHref = null, level = 3 }) {
  const date = badge.iso
    ? `<time datetime="${escAttr(badge.iso)}">${esc(badge.text)}</time>`
    : esc(badge.text);
  const eb = eyebrow ? `<p class="doc-card__eyebrow">${esc(eyebrow)}</p>` : '';
  const name = titleHref ? siteTitleLink(titleHref, title, 'doc-card__title-link') : esc(title);
  return `<article class="doc-card">
  <div class="doc-card__media">${cover}<p class="doc-card__date">${date}</p></div>
  <div class="doc-card__body">
    ${eb}<h${level} class="doc-card__title">${name}</h${level}>
    <p class="doc-card__summary">${esc(summary)}</p>
    <a class="doc-card__cta" href="${escAttr(href)}">Read more<span class="u-visually-hidden">: ${esc(title)}</span>${ARROW}</a>
  </div>
</article>`;
}

/**
 * Cards grouped by category: groups in order of first appearance, cards in
 * manifest order. (icjia-docs sorts newest-first; for a fixed set of reports
 * the manifest's reading order is the better order.)
 */
export function groupCards(items) {
  const groups = new Map();
  for (const item of items) {
    const key = item.category || '';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  return [...groups].map(([category, list]) => ({ category, items: list }));
}

export function renderGroups(groups, showHeadings) {
  const level = showHeadings ? 3 : 2;
  return groups
    .map((g) => {
      const head =
        showHeadings && g.category
          ? `<div class="card-group__head"><h2 class="card-group__title">${esc(g.category)}</h2>` +
            `<span class="card-group__rule" aria-hidden="true"></span>` +
            `<span class="card-group__count">${g.items.length}</span></div>`
          : '';
      const cards = g.items.map((item) => cardHtml({ ...item, level })).join('\n');
      return `<section class="card-group">${head}<div class="card-grid">${cards}</div></section>`;
    })
    .join('\n');
}

/** The portal home: hero, counts, one card per section. */
export function homeMain(site, sections) {
  const cards = sections.map((s) => ({
    category: s.category,
    href: `/docs/${s.slug}/`,
    cover: coverHtml({ imageSrc: s.image || null, monogramText: monogram(s.slug), stampText: 'Section', seed: s.slug }),
    eyebrow: `${s.pages.length} ${s.pages.length === 1 ? 'document' : 'documents'}`,
    badge: { iso: s.date, text: formatDate(s.date) },
    title: s.title,
    summary: s.description,
    titleHref: s.url || null,
  }));
  const docs = sections.reduce((n, s) => n + s.pages.length, 0);
  const newest = sections.reduce((max, s) => (s.date > max ? s.date : max), '0000-00-00');
  return `<div class="hero">
  <p class="eyebrow">ICJIA Web Team</p>
  <h1>Documentation</h1>
  <p class="hero__lead">${esc(site.description)}</p>
  <div class="index-meta">
    <span><b>${sections.length}</b> ${sections.length === 1 ? 'section' : 'sections'}</span>
    <span><b>${docs}</b> ${docs === 1 ? 'document' : 'documents'}</span>
    <span>Updated <b><time datetime="${newest}">${formatDate(newest)}</time></b></span>
  </div>
</div>
${renderGroups(groupCards(cards), true)}`;
}

/** A section's landing page: breadcrumb, heading, one card per report. */
export function sectionMain(section) {
  const cards = section.pages.map((p) => ({
    category: p.category || '',
    href: `/docs/${section.slug}/${p.file}`,
    cover: coverHtml({
      imageSrc: p.image || null,
      monogramText: monogram(p.title),
      stampText: 'Document',
      seed: `${section.slug}/${p.slug}`,
    }),
    eyebrow: '',
    badge: p.badge,
    title: p.title,
    summary: p.description,
  }));
  // The heading doubles as the link to the site itself (new tab) when the
  // manifest gives one; the reports keep linking from their cards.
  const h1 = section.url
    ? siteTitleLink(section.url, section.title, 'section-head__site-link')
    : esc(section.title);
  return `<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="/docs/">Docs</a>${SEP}<span class="breadcrumb__current" aria-current="page">${esc(section.title)}</span>
</nav>
<div class="section-head">
  <p class="eyebrow">${esc(section.category)}</p>
  <h1>${h1}</h1>
  <p class="section-head__lead">${esc(section.description)}</p>
</div>
${renderGroups(groupCards(cards), section.pages.some((p) => p.category))}`;
}

/** A report inside the portal: breadcrumb, Word download, the report, a way back. */
export function docMain(section, page, body) {
  const tools = page.download
    ? `<p class="doc-tools"><a class="doc-tools__download" href="${escAttr(page.download.href)}" download>` +
      `${DOWNLOAD}Download Word version<span class="doc-tools__meta">.docx · ${formatBytes(page.download.bytes)}</span></a></p>\n`
    : '';
  return `<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="/docs/">Docs</a>${SEP}<a href="/docs/${section.slug}/">${esc(section.title)}</a>${SEP}<span class="breadcrumb__current" aria-current="page">${esc(page.title)}</span>
</nav>
${tools}<article class="prose-doc">
${body}
</article>
<p class="doc-foot"><a href="/docs/${section.slug}/">&larr; Back to ${esc(section.title)}</a></p>`;
}

const TOKENS = /\{\{(?:TITLE|DESCRIPTION|CANONICAL|OG_IMAGE|YEAR|CSSV|MAIN)\}\}/g;

/**
 * Fill the page shell. A function replacement inserts every value literally,
 * so a "$" in a report (a dollar figure) is never read as a replacement
 * pattern, and text inside a report is never scanned for tokens.
 */
export function renderLayout(layout, { title, description, canonical, ogImage, main, year, cssVersion }) {
  const map = {
    '{{TITLE}}': esc(title),
    '{{DESCRIPTION}}': escAttr(description),
    '{{CANONICAL}}': escAttr(canonical),
    '{{OG_IMAGE}}': escAttr(ogImage),
    '{{YEAR}}': String(year),
    '{{CSSV}}': escAttr(cssVersion),
    '{{MAIN}}': main,
  };
  return layout.replace(TOKENS, (token) => map[token]);
}
