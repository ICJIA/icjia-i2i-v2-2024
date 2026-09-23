// transform.mjs — what happens to a report's HTML before it is wrapped in the
// portal shell. Pure string in, string out; unit-tested in
// tests/unit/docsPortalTransform.test.ts. extractBody, focusableCodeBlocks and
// colorTrends are ICJIA/icjia-docs build.js unchanged; wrapTables and
// repointLinks are new to this portal.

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
 * Code blocks scroll sideways too (`.prose-doc pre` has overflow-x: auto), so
 * they need the same tabindex. Skips any <pre> that already declares one.
 */
export function focusableCodeBlocks(html) {
  return html.replace(/<pre\b([^>]*)>/gi, (tag, attrs) =>
    /\btabindex\s*=/i.test(attrs) ? tag : `<pre tabindex="0"${attrs}>`,
  );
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

/** Every transform, in order, for one standalone report. */
export function prepareReport(html, { origins = [], published = new Set() } = {}) {
  return colorTrends(
    focusableCodeBlocks(wrapTables(repointLinks(extractBody(html), origins, published))),
  );
}
