// transform.mjs — what happens to a report's HTML before it is wrapped in the
// portal shell. Pure string in, string out; unit-tested in
// tests/unit/docsPortalTransform.test.ts. extractBody and colorTrends are
// ICJIA/icjia-docs build.js unchanged; the rest are new to this portal.

/**
 * The contents of <body> in a standalone pandoc document. Its <head> and
 * <style> blocks are dropped, so the portal's theme drives presentation.
 */
export function extractBody(html) {
  const m = /<body[^>]*>([\s\S]*)<\/body>/i.exec(html);
  return m ? m[1].trim() : html.trim();
}

// A `.table-scroll` wrapper's opening tag, as the last thing before a table.
const WRAPPER_OPEN = /<div\b[^>]*\bclass="[^"]*\btable-scroll\b[^"]*"[^>]*>\s*$/i;

/**
 * Every table scrolls on its own on a phone, reachable by keyboard.
 *
 * tabindex="0" is required, not decorative: a scrollable region only a mouse
 * can pan fails WCAG 2.1.1 (axe's scrollable-region-focusable). The reports'
 * build scripts already wrap their tables — build-report.sh in
 * `div.table-scroll`, sheetify.py in `div.sheet__scroll.table-scroll` — but
 * without the tabindex, so existing wrappers gain the attribute and are not
 * wrapped twice. Bare tables (the health check's) get the whole wrapper.
 * Assumes tables are not nested, which holds for pandoc output.
 */
export function wrapTables(html) {
  const focusable = html.replace(
    /<div\b([^>]*\bclass="[^"]*\btable-scroll\b[^"]*"[^>]*)>/gi,
    (tag, attrs) => (/\btabindex\s*=/i.test(attrs) ? tag : `<div${attrs} tabindex="0">`),
  );
  return focusable.replace(/<table\b[\s\S]*?<\/table>/gi, (table, offset, whole) =>
    WRAPPER_OPEN.test(whole.slice(Math.max(0, offset - 400), offset))
      ? table
      : `<div class="table-scroll" tabindex="0">${table}</div>`,
  );
}

/**
 * Drop pandoc's <colgroup> column widths, so the browser sizes each column to
 * its content: short label columns shrink and long text gets the room. pandoc
 * derives the widths from the Markdown's dash counts (equal, in these reports),
 * and in the assessment's spreadsheets they were one column out of step with
 * the added row numbers — Table 1's 176-character descriptions got 123 px.
 */
export function dropColgroups(html) {
  return html.replace(/<colgroup\b[^>]*>[\s\S]*?<\/colgroup>/gi, '');
}

/** An element's attributes with one more class. */
const withClass = (attrs, name) =>
  /\bclass="/i.test(attrs) ? attrs.replace(/\bclass="/i, `class="${name} `) : `${attrs} class="${name}"`;

/** A cell's words: tags and entities not counted, spaces collapsed. */
const cellText = (inner) =>
  inner
    .replace(/<[^>]*>/g, '')
    .replace(/&[a-z0-9#]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * An empty header cell becomes an ordinary cell. pandoc writes a blank
 * Markdown header (a corner, or a column of row numbers) as `<th></th>`, which
 * names nothing: axe reports it on every report page (empty-table-header), and
 * a screen reader announces a column with no name. As a `<td>` it is simply
 * the empty corner it looks like. A header with any words in it is kept.
 */
export function emptyHeadersToCells(html) {
  return html.replace(/<th\b([^>]*)>([\s\S]*?)<\/th>/gi, (cell, attrs, inner) =>
    cellText(inner) ? cell : `<td${attrs.replace(/\s*\bscope="[^"]*"/i, '')}>${inner}</td>`,
  );
}

/**
 * Mark table cells that hold running text (80+ characters, tags and entities
 * not counted) with `cell-long`, so the stylesheet can keep their column at a
 * readable width while short columns shrink to their content. A cap alone is
 * not enough: browsers lay out a `width: max-content` table as "fit the space",
 * shrinking every column toward its narrowest — a 150-character column in the
 * assessment ended up 182 px wide. With a floor on long cells, a table with
 * more long columns than fit scrolls sideways instead of squeezing them.
 */
export function markLongCells(html, minChars = 80) {
  return html.replace(/<td\b([^>]*)>([\s\S]*?)<\/td>/gi, (cell, attrs, inner) =>
    cellText(inner).length < minChars ? cell : `<td${withClass(attrs, 'cell-long')}>${inner}</td>`,
  );
}

/**
 * A short cell that records a change — "⚠️ 14 · 18 → ✅ 0", "94 → 100",
 * "12:01:17 → 13:28:33" — is marked `cell-change`, so the stylesheet keeps it
 * on one line: before and after are read together instead of breaking at the
 * arrow. When the after side is a pass (→ ✅ 0) it is wrapped in `change-to`
 * and set in the pass colour, because that is the fix, and the fix is what a
 * reader is looking for.
 */
export function markChangeCells(html, maxChars = 28) {
  return html.replace(/<td\b([^>]*)>([\s\S]*?)<\/td>/gi, (cell, attrs, inner) => {
    const text = cellText(inner);
    if (text.length > maxChars || !/\S → \S/.test(text)) return cell;
    const body = inner.replace(
      /→ (<span class="ico ico--pass"[^>]*>✅<\/span>[^<]*)$/,
      '<span class="change-to">→ $1</span>',
    );
    return `<td${withClass(attrs, 'cell-change')}>${body}</td>`;
  });
}

/**
 * The status icons (✅ ⚠️ ℹ️ ❌) explain themselves in a title attribute, which
 * a browser shows only after the pointer rests on the icon for a second or so,
 * and never on a click, so the question-mark cursor seemed to promise something
 * that did not happen. The portal shows the explanation at once, as its own
 * tooltip (styles.css), from `data-tip`. The title goes: two tooltips for one
 * icon would be worse than one. The aria-label, which screen readers use, is
 * untouched.
 */
export function iconTips(html) {
  return html.replace(/<span class="ico ico--[a-z]+"[^>]*>/g, (tag) => tag.replace(/ title="/, ' data-tip="'));
}

/**
 * "✅ Pass" is one unit in a narrow Result column: join the check and the word
 * with a no-break space, so they never land on separate lines. Longer notes
 * after the word ("· 6 flags were a false positive") still wrap as usual.
 */
export function keepPassTogether(html) {
  return html.replace(/(<span class="ico ico--pass"[^>]*>✅<\/span>) Pass\b/g, '$1 Pass');
}

/**
 * A code block that wraps instead of scrolling. HTML_CodeSniffer warns on
 * every <pre>, since preformatted text may need scrolling in two directions
 * (WCAG 1.4.10, C32); `.code-block` keeps the line breaks with white-space:
 * pre-wrap and so needs neither the scrolling nor a tabindex to reach it.
 */
export function wrappingCodeBlocks(html) {
  return html
    .replace(/<pre\b([^>]*)>/gi, (tag, attrs) => {
      const rest = attrs.replace(/\s*\btabindex\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/i, '');
      return `<div${withClass(rest, 'code-block')}>`;
    })
    .replace(/<\/pre>/gi, '</div>');
}

/**
 * Colour the trend arrows in report tables: ▲ up = green, ▼ down = red.
 * Rewrites text only, never tags, so an arrow inside an attribute
 * (alt="Visitors ▲ 9%") cannot corrupt the markup.
 */
export function colorTrends(html) {
  return html.replace(/<[^>]*>|[^<]+/g, (chunk) =>
    chunk.startsWith('<')
      ? chunk
      : chunk
          .replace(/▲/g, '<span class="trend-up">▲</span>')
          .replace(/▼/g, '<span class="trend-down">▼</span>'),
  );
}

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Point links at the portal's own copy of a file instead of another site's.
 *
 * The progress report links to the assessment, its plain-text editions and the
 * screenshot gallery on i2i-docs.netlify.app, which is password-protected; a
 * manager reading the public portal would hit a password prompt mid-read. A
 * link to `<origin>/<path>` becomes `<path>` — relative, because published
 * files sit beside the page — when `published` holds that path. Everything else
 * is left alone: files the portal does not publish (the annotations .docx), and
 * the bare origin, which the report names in its own link text.
 */
export function repointLinks(html, origins, published) {
  let out = html;
  for (const origin of origins) {
    const rx = new RegExp(`href="${escapeRegExp(origin)}/([^"?#]+)([?#][^"]*)?"`, 'g');
    out = out.replace(rx, (attr, file, suffix = '') =>
      published.has(file) ? `href="${file}${suffix}"` : attr,
    );
  }
  return out;
}

/**
 * pandoc's title block (title, subtitle, author, date) comes first in every
 * report. Lifted off, it can open the page with the portal's panels — last
 * updated, at a glance, downloads, contents — between it and the report.
 */
export function splitTitleBlock(html) {
  const m = /^\s*(<header id="title-block-header">[\s\S]*?<\/header>)/.exec(html);
  return m ? { title: m[1], rest: html.slice(m[0].length) } : { title: '', rest: html };
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", '#x27': "'", nbsp: ' ' };
const plainText = (html) =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&(amp|lt|gt|quot|#39|#x27|nbsp);/g, (_, e) => ENTITIES[e])
    .replace(/\s+/g, ' ')
    .trim();

const HEADING = /<h([1-3])\b([^>]*)>([\s\S]*?)<\/h\1>/gi;
const isTitle = (attrs) => /\bclass="[^"]*\btitle\b/.test(attrs);

/**
 * The report's top-level sections, for the "In this report" tiles: every
 * heading at the highest level below the title (h2 in the progress report and
 * the assessment, h1 in the health check) that has an id to jump to. A heading
 * that numbers itself ("1. What was audited") keeps its own number on its
 * tile; the report's own "Contents" heading is not a destination. Each such
 * heading gains `section-heading`, for the banner style and the sticky-header
 * scroll offset.
 */
export function outlineSections(html) {
  const levels = [...html.matchAll(HEADING)].filter((m) => !isTitle(m[2])).map((m) => Number(m[1]));
  if (!levels.length) return { html, sections: [] };
  const level = Math.min(...levels);
  const sections = [];
  const out = html.replace(HEADING, (full, lv, attrs, inner) => {
    if (Number(lv) !== level || isTitle(attrs)) return full;
    const id = /\bid="([^"]+)"/.exec(attrs)?.[1];
    const text = plainText(inner);
    if (!id || /^contents$/i.test(text)) return full;
    const numbered = /^(\d+)\.\s+(.+)$/.exec(text);
    sections.push({ id, number: numbered ? numbered[1] : null, label: numbered ? numbered[2] : text });
    return `<h${lv}${withClass(attrs, 'section-heading')}>${inner}</h${lv}>`;
  });
  return { html: out, sections };
}

const HEADING_TEXT = /<h[1-4]\b[^>]*>([\s\S]*?)<\/h[1-4]>/gi;

/**
 * Every table gets a caption: the heading above it, visually hidden, and
 * numbered when one heading has several tables. pandoc writes none for a
 * Markdown table, and HTML_CodeSniffer asks for one on every data table
 * (H39.3). A table that brings its own caption is left alone.
 */
export function addCaptions(html) {
  let lastHeading = '', count = 0;
  const heads = [...html.matchAll(HEADING_TEXT)].map((m) => ({ at: m.index, text: plainText(m[1]) }));
  let h = 0, n = 0;
  return html.replace(/<table\b([^>]*)>/gi, (tag, attrs, offset) => {
    while (h < heads.length && heads[h].at < offset) { lastHeading = heads[h].text; count = 0; h++; }
    n++; count++;
    const after = html.slice(offset + tag.length, offset + tag.length + 120);
    if (/^\s*<caption\b/i.test(after)) return tag;
    const name = lastHeading ? (count > 1 ? `${lastHeading} (table ${count})` : lastHeading) : `Table ${n}`;
    return `${tag}<caption class="u-visually-hidden">${name}</caption>`;
  });
}

/**
 * A paragraph that is nothing but one emphasis element keeps its look through
 * a class: bold summary lines become .p-lead, italic asides .p-note. HTML_
 * CodeSniffer reads a paragraph whose only child is strong, em, b, i or u as
 * a heading in disguise (H42). Each paragraph is judged on its own, and one
 * wrapped in both kinds is unwrapped all the way; text with emphasis inside
 * it is untouched.
 */
const EMPHASIS_CLASS = { strong: 'p-lead', b: 'p-lead', em: 'p-note', i: 'p-note', u: 'p-note' };
export function emphasisOnlyParagraphs(html) {
  return html.replace(/<p\b([^>]*)>((?:(?!<\/p>)[\s\S])*)<\/p>/gi, (p, attrs, inner) => {
    const classes = [];
    let body = inner;
    for (;;) {
      const m = /^\s*<(strong|em|b|i|u)\b[^>]*>([\s\S]*)<\/\1>\s*$/i.exec(body);
      if (!m || new RegExp(`</${m[1]}\\b`, 'i').test(m[2])) break;
      classes.unshift(EMPHASIS_CLASS[m[1].toLowerCase()]);
      body = m[2];
    }
    if (!classes.length) return p;
    return `<p${withClass(attrs, [...new Set(classes)].join(' '))}>${body}</p>`;
  });
}

/**
 * A sentence with two links in it is not a navigation list, but
 * HTML_CodeSniffer counts the link children of a paragraph and asks for a list
 * when it finds more than one (H48). Each link in such a paragraph is wrapped,
 * which changes nothing for a reader or a screen reader. Table cells and list
 * items are not paragraphs and are left alone.
 */
export function separateProseLinks(html) {
  return html.replace(/<p\b[^>]*>[\s\S]*?<\/p>/gi, (p) => {
    const links = p.match(/<a\b[^>]*>[\s\S]*?<\/a>/gi) || [];
    if (links.length < 2) return p;
    return p.replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi, (a) => `<span class="prose-link">${a}</span>`);
  });
}

/** Every transform, in order, for one standalone report. */
export function prepareReport(html, { origins = [], published = new Set() } = {}) {
  const cells = markChangeCells(
    markLongCells(emptyHeadersToCells(dropColgroups(repointLinks(extractBody(html), origins, published)))),
  );
  const tables = addCaptions(wrapTables(cells));
  return separateProseLinks(
    emphasisOnlyParagraphs(keepPassTogether(iconTips(colorTrends(wrappingCodeBlocks(tables))))),
  );
}
