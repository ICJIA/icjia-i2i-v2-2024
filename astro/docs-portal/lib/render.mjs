// render.mjs — the portal's markup: cards, the portal home, a section's
// landing page, the wrapped report page, and the layout fill. Pure;
// unit-tested in tests/unit/docsPortalRender.test.ts.
//
// Ported from ICJIA/icjia-docs build.js. The card markup and its accessibility
// reasoning are unchanged; differences are noted where they happen. The report
// page adds an infographic layer for managers who scan rather than read: when
// it was last updated, the headline numbers, big download tiles, and a tile
// for every section.
import { formatDate } from './dates.mjs';
import { DOWNLOAD_KINDS } from './manifest.mjs';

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
const svg = (size, paths) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" ` +
  `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const ARROW = svg(16, '<path d="M5 12h14M13 6l6 6-6 6" />');
const CALENDAR = svg(18, '<rect x="3" y="4.5" width="18" height="17" rx="2.5" /><path d="M3 9.5h18M8 2.5v4M16 2.5v4" />');
const JUMP = svg(18, '<path d="M12 5v14M6 13l6 6 6-6" />');

/** What each kind of download is, in a manager's words, and how it is drawn. */
export const KINDS = {
  docx: {
    title: 'Word document',
    desc: 'Send it to someone, or print it',
    chip: 'Word',
    icon: '<path d="M6 3.5h8L18.5 8v11.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" /><path d="M14 3.5V8h4.5" /><path d="M8.5 12.5h7M8.5 15.5h7M8.5 18h4" />',
  },
  llm: {
    title: 'AI-ready text',
    desc: 'Paste into ChatGPT, Claude or Copilot and ask it questions',
    chip: 'AI-ready text',
    icon: '<path d="M4 5.5h16v10.5H10l-5 4v-4H4Z" /><path d="M12 8.2v4.6M9.7 10.5h4.6" />',
  },
  json: {
    title: 'Raw data (JSON)',
    desc: 'Every number in the report, for an AI tool or a spreadsheet',
    chip: 'JSON data',
    icon: '<path d="M8.5 4C6.5 4 6.5 5.5 6.5 7s0 3-2 3c2 0 2 1.5 2 3s0 3 2 3M15.5 4c2 0 2 1.5 2 3s0 3 2 3c-2 0-2 1.5-2 3s0 3-2 3" />',
  },
  zip: {
    title: 'All tables (CSV)',
    desc: 'Every table as a spreadsheet file, in one zip',
    chip: 'CSV tables',
    icon: '<rect x="3.5" y="4.5" width="17" height="15" rx="2" /><path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15" />',
  },
  gallery: {
    title: 'Screenshot gallery',
    desc: 'Every page, captured at mobile and desktop width',
    chip: 'Screenshots',
    icon: '<rect x="3.5" y="4.5" width="17" height="15" rx="2" /><circle cx="9" cy="10" r="1.8" /><path d="m20.5 16-5-5-8 8.5" />',
  },
  md: {
    title: 'Markdown source',
    desc: 'The plain text the report is built from',
    chip: 'Markdown',
    icon: '<path d="M4 6h16M4 10h16M4 14h10M4 18h7" />',
  },
};
// The order tiles and chips appear in, most useful to a manager first.
const KIND_ORDER = ['docx', 'llm', 'json', 'zip', 'gallery', 'md'];
const byKind = (downloads) =>
  [...downloads].sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind));

// Breadcrumb items are a list; the "/" between them is drawn by CSS.
const crumbs = (items) =>
  `<ol class="breadcrumb__list">${items.map((i) => `<li${i.current ? ' class="breadcrumb__current" aria-current="page"' : ''}>${i.href ? `<a href="${escAttr(i.href)}">${esc(i.text)}</a>` : esc(i.text)}</li>`).join('')}</ol>`;
const updatedBadge = (iso) => ({ iso, text: `Updated ${formatDate(iso)}` });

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

/**
 * A card cover: the manifest's image, or a generated placeholder. A designed
 * cover shows the report's title, so it is described as that rather than
 * marked decorative: every picture on the portal has a description, as on
 * the site (HTML_CodeSniffer H67.2 notes each empty alt).
 */
export function coverHtml({ imageSrc, monogramText, stampText, seed, title = '' }) {
  if (imageSrc) {
    return (
      `<div class="doc-card__cover"><img src="${escAttr(imageSrc)}" alt="${escAttr(title ? `Cover of ${title}` : 'Cover')}" width="1072" height="563" ` +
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
 * cover is aria-hidden and the date must stay in the accessibility tree. The
 * CTA's ::after stretches over the whole card, so the card holds one link —
 * plus, on section cards, the site-title link, which the CSS lifts above that
 * overlay. `level` is 3 under a category heading and 2 without one, so heading
 * levels never skip. `formats` lists what the report can be downloaded as.
 */
export function cardHtml({ href, cover, eyebrow, badge, title, summary, titleHref = null, level = 3, formats = [] }) {
  const date = badge.iso
    ? `<time datetime="${escAttr(badge.iso)}">${esc(badge.text)}</time>`
    : esc(badge.text);
  const eb = eyebrow ? `<p class="doc-card__eyebrow">${esc(eyebrow)}</p>` : '';
  const name = titleHref ? siteTitleLink(titleHref, title, 'doc-card__title-link') : esc(title);
  const chips = formats.length
    ? `<ul class="doc-card__formats" aria-label="Also available as">${formats
        .map((f) => `<li>${esc(f)}</li>`)
        .join('')}</ul>`
    : '';
  return `<article class="doc-card">
  <div class="doc-card__media">${cover}<p class="doc-card__date">${date}</p></div>
  <div class="doc-card__body">
    ${eb}<h${level} class="doc-card__title">${name}</h${level}>
    <p class="doc-card__summary">${esc(summary)}</p>
    ${chips}<a class="doc-card__cta" href="${escAttr(href)}"><span class="doc-card__cta-label">Read more<span class="u-visually-hidden"> about ${esc(title)}</span></span>${ARROW}</a>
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
    cover: coverHtml({ imageSrc: s.image || null, monogramText: monogram(s.slug), stampText: 'Section', seed: s.slug, title: s.title }),
    eyebrow: `${s.pages.length} ${s.pages.length === 1 ? 'document' : 'documents'}`,
    badge: updatedBadge(s.date),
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

// Three ways to use a report, for readers who have never used an "AI-ready" file.
const HOW_TO = [
  ['<path d="M3.5 5.5h17v13h-17z" /><path d="M3.5 9h17" />', 'Read it here', 'every report opens as a web page, with a tile for each section.'],
  [KINDS.docx.icon, 'Send it', 'download the Word version and attach it to an email.'],
  [KINDS.llm.icon, 'Ask an AI', 'download the AI-ready text and paste it into ChatGPT, Claude or Copilot.'],
];

/** A section's landing page: breadcrumb, heading, how to use it, one card per report. */
export function sectionMain(section) {
  const cards = section.pages.map((p) => ({
    category: p.category || '',
    href: `/docs/${section.slug}/${p.file}`,
    cover: coverHtml({
      imageSrc: p.image || null,
      monogramText: monogram(p.title),
      stampText: 'Document',
      seed: `${section.slug}/${p.slug}`,
      title: p.title,
    }),
    eyebrow: p.week ? `Latest: ${p.week}` : '',
    badge: updatedBadge(p.updated),
    title: p.title,
    summary: p.description,
    formats: byKind(p.downloads || []).filter((d) => d.kind !== 'md').map((d) => KINDS[d.kind].chip),
  }));
  // The heading doubles as the link to the site itself (new tab) when the
  // manifest gives one; the reports keep linking from their cards.
  const h1 = section.url
    ? siteTitleLink(section.url, section.title, 'section-head__site-link')
    : esc(section.title);
  const howTo = HOW_TO.map(
    ([icon, what, how]) =>
      `<li class="how-to__item"><span class="how-to__icon">${svg(22, icon)}</span><span><b>${what}</b> — ${how}</span></li>`,
  ).join('');
  return `<nav class="breadcrumb" aria-label="Breadcrumb">
  ${crumbs([{ href: '/docs/', text: 'Docs' }, { text: section.title, current: true }])}
</nav>
<div class="section-head">
  <p class="eyebrow">${esc(section.category)}</p>
  <h1>${h1}</h1>
  <p class="section-head__lead">${esc(section.description)}</p>
</div>
<ul class="how-to" aria-label="How to use these reports">${howTo}</ul>
${renderGroups(groupCards(cards), section.pages.some((p) => p.category))}`;
}

/** "Last updated" — the first thing a manager checking for news looks for. */
export function updatedHtml(page) {
  const week = page.week ? `<span class="report__week">Latest diary entry: ${esc(page.week)}</span>` : '';
  return (
    `<p class="report__updated">${CALENDAR}<span>Last updated <time datetime="${escAttr(page.updated)}">` +
    `${esc(formatDate(page.updated))}</time></span>${week}</p>`
  );
}

/** The report's headline numbers, as big tiles. */
export function glanceHtml(highlights = []) {
  if (!highlights.length) return '';
  const tiles = highlights
    .map(
      (h) =>
        `<li class="glance__tile"><span class="glance__value">${esc(h.value)}</span>` +
        `<span class="glance__label">${esc(h.label)}</span></li>`,
    )
    .join('');
  return `<section class="panel" aria-labelledby="portal-glance-title">
<h2 class="panel__title" id="portal-glance-title">At a glance</h2>
<ul class="glance">${tiles}</ul>
</section>`;
}

/** Big download tiles: what the file is for, its type and size. */
export function downloadsHtml(downloads = []) {
  if (!downloads.length) return '';
  const tiles = byKind(downloads)
    .map((d) => {
      const k = KINDS[d.kind];
      // The gallery is a page to open, not a file to save.
      const save = d.kind === 'gallery' ? '' : ' download';
      const meta = d.kind === 'gallery' ? 'web page' : `${DOWNLOAD_KINDS[d.kind]} · ${formatBytes(d.bytes)}`;
      return (
        `<li><a class="download download--${d.kind}" href="${escAttr(d.href)}"${save}>` +
        `<span class="download__icon">${svg(26, k.icon)}</span>` +
        `<span class="download__text"><span class="download__title">${esc(k.title)}</span>` +
        `<span class="download__desc">${esc(k.desc)}</span></span>` +
        `<span class="download__meta">${esc(meta)}</span></a></li>`
      );
    })
    .join('');
  return `<section class="panel" aria-labelledby="portal-downloads-title">
<h2 class="panel__title" id="portal-downloads-title">Take it with you</h2>
<ul class="downloads">${tiles}</ul>
</section>`;
}

/**
 * A tile for every section, to jump straight there. A section that numbers
 * itself shows that number; the others show an arrow. The ids are prefixed:
 * the assessment has its own "contents" heading.
 */
export function contentsHtml(sections = []) {
  if (!sections.length) return '';
  const tiles = sections
    .map(
      (s) =>
        `<li><a class="contents__tile" href="#${escAttr(s.id)}">` +
        (s.number
          ? `<span class="contents__n">${esc(s.number)}</span>`
          : `<span class="contents__n contents__n--mark">${JUMP}</span>`) +
        `<span class="contents__label">${esc(s.label)}</span></a></li>`,
    )
    .join('');
  return `<nav class="panel" id="portal-contents" aria-labelledby="portal-contents-title">
<h2 class="panel__title" id="portal-contents-title">In this report</h2>
<ul class="contents">${tiles}</ul>
</nav>`;
}

/**
 * A report inside the portal: breadcrumb, its own title, the infographic
 * panels, the report, a way back — and a floating button back to the section
 * tiles from anywhere in a long report.
 */
export function docMain(section, page, { titleBlock = '', body, sections = [] }) {
  const panels = [updatedHtml(page), glanceHtml(page.highlights), downloadsHtml(page.downloads), contentsHtml(sections)]
    .filter(Boolean)
    .join('\n');
  const title = titleBlock ? `<div class="prose-doc report__title">\n${titleBlock}\n</div>\n` : '';
  // The button rides the bottom of the window while the report is on screen:
  // sticky, not fixed, so it stays part of the page's flow (WCAG 1.4.10).
  const toContents = sections.length
    ? `\n<div class="to-contents-bar"><a class="to-contents" href="#portal-contents"><span aria-hidden="true">↑</span> Contents</a></div>`
    : '';
  return `<nav class="breadcrumb" aria-label="Breadcrumb">
  ${crumbs([{ href: '/docs/', text: 'Docs' }, { href: `/docs/${section.slug}/`, text: section.title }, { text: page.title, current: true }])}
</nav>
<article class="report">
${title}<div class="report__panels">
${panels}
</div>
<div class="prose-doc">
${body}
</div>
</article>
<p class="doc-foot"><a href="/docs/${section.slug}/">&larr; Back to ${esc(section.title)}</a></p>${toContents}`;
}

const TOKENS = /\{\{(?:TITLE|DESCRIPTION|CANONICAL|OG_IMAGE|YEAR|CSSV|SITE_URL|MAIN)\}\}/g;

/**
 * Fill the page shell. A function replacement inserts every value literally,
 * so a "$" in a report (a dollar figure) is never read as a replacement
 * pattern, and text inside a report is never scanned for tokens.
 */
export function renderLayout(layout, { title, description, canonical, ogImage, main, year, cssVersion, siteUrl = '' }) {
  const map = {
    '{{TITLE}}': esc(title),
    '{{DESCRIPTION}}': escAttr(description),
    '{{CANONICAL}}': escAttr(canonical),
    '{{OG_IMAGE}}': escAttr(ogImage),
    '{{YEAR}}': String(year),
    '{{CSSV}}': escAttr(cssVersion),
    '{{SITE_URL}}': escAttr(siteUrl),
    '{{MAIN}}': main,
  };
  return layout.replace(TOKENS, (token) => map[token]);
}
