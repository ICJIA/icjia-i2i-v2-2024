import { describe, expect, it } from 'vitest';
import {
  addCaptions,
  colorTrends,
  dropColgroups,
  emphasisOnlyParagraphs,
  emptyHeadersToCells,
  extractBody,
  iconTips,
  keepPassTogether,
  markChangeCells,
  markLongCells,
  outlineSections,
  prepareReport,
  repointLinks,
  separateProseLinks,
  splitTitleBlock,
  wrapTables,
  wrappingCodeBlocks,
} from '../../docs-portal/lib/transform.mjs';

describe('docs portal: report transforms', () => {
  // pandoc writes a blank Markdown header (a corner or row-number column) as
  // <th></th>: axe flags it (empty-table-header) on every report page, and a
  // screen reader announces a column with no name.
  it('turns an empty header cell into an ordinary cell, and keeps headers that name something', () => {
    const table =
      '<table><thead><tr class="header"><th></th><th>What</th><th style="text-align: left;"> </th></tr></thead>' +
      '<tbody><tr><td>1</td><td>x</td><td>y</td></tr></tbody></table>';
    expect(emptyHeadersToCells(table)).toBe(
      '<table><thead><tr class="header"><td></td><th>What</th><td style="text-align: left;"> </td></tr></thead>' +
        '<tbody><tr><td>1</td><td>x</td><td>y</td></tr></tbody></table>',
    );
    expect(emptyHeadersToCells('<th scope="col"><span></span>&nbsp;</th><th>✅ Result</th>')).toBe(
      '<td><span></span>&nbsp;</td><th>✅ Result</th>',
    );
  });

  it('runs that on every report it prepares', () => {
    expect(prepareReport('<body><table><thead><tr><th></th><th>A</th></tr></thead></table></body>')).not.toMatch(
      /<th>\s*<\/th>/,
    );
  });

  it('keeps only the body of a standalone document, dropping its styles', () => {
    const html =
      '<!DOCTYPE html><html><head><style>body{background:#f5e7de}</style></head><body class="x">\n<p>Hi</p>\n</body></html>';
    expect(extractBody(html)).toBe('<p>Hi</p>');
    expect(extractBody('<p>fragment</p>')).toBe('<p>fragment</p>');
  });

  it('wraps a bare table in a keyboard-scrollable region', () => {
    expect(wrapTables('<table><tr><td>1</td></tr></table>')).toBe(
      '<div class="table-scroll" tabindex="0"><table><tr><td>1</td></tr></table></div>',
    );
  });

  it('does not wrap a table the report already wrapped — it adds the missing tabindex', () => {
    // build-report.sh and sheetify.py wrap their tables, without a tabindex.
    expect(wrapTables('<div class="table-scroll"><table><tr><td>1</td></tr></table></div>')).toBe(
      '<div class="table-scroll" tabindex="0"><table><tr><td>1</td></tr></table></div>',
    );
    expect(
      wrapTables('<div class="sheet__scroll table-scroll"><table><tr><td>2</td></tr></table></div>'),
    ).toBe(
      '<div class="sheet__scroll table-scroll" tabindex="0"><table><tr><td>2</td></tr></table></div>',
    );
  });

  it('handles wrapped and bare tables in the same document', () => {
    const html =
      '<div class="table-scroll">\n<table><tr><td>a</td></tr></table></div><p>x</p><table><tr><td>b</td></tr></table>';
    expect(wrapTables(html)).toBe(
      '<div class="table-scroll" tabindex="0">\n<table><tr><td>a</td></tr></table></div><p>x</p>' +
        '<div class="table-scroll" tabindex="0"><table><tr><td>b</td></tr></table></div>',
    );
  });

  it('drops the fixed column widths, so columns size to their content', () => {
    const html =
      '<table>\n<colgroup>\n<col style="width: 50%" />\n<col style="width: 50%" />\n</colgroup>\n<tbody><tr><td>a</td></tr></tbody></table>';
    expect(dropColgroups(html)).toBe('<table>\n\n<tbody><tr><td>a</td></tr></tbody></table>');
    expect(dropColgroups('<table><tr><td>no widths</td></tr></table>')).toBe(
      '<table><tr><td>no widths</td></tr></table>',
    );
  });

  it('marks cells that hold running text, so their column keeps a readable width', () => {
    const long = 'A description long enough to be running text rather than a label or a number, well past eighty characters.';
    expect(markLongCells(`<tr><td>Short</td><td>${long}</td><td class="sheet__n">3</td></tr>`)).toBe(
      `<tr><td>Short</td><td class="cell-long">${long}</td><td class="sheet__n">3</td></tr>`,
    );
    // An existing class is kept; tags and entities do not count as text.
    const linked = `<td class="x"><a href="https://example.org/a-very-long-address-that-is-not-text">${long}</a></td>`;
    expect(markLongCells(linked)).toBe(linked.replace('class="x"', 'class="cell-long x"'));
    expect(markLongCells('<td><img src="data:image/png;base64,' + 'A'.repeat(500) + '" alt="" /></td>')).toBe(
      '<td><img src="data:image/png;base64,' + 'A'.repeat(500) + '" alt="" /></td>',
    );
  });

  it('keeps a short before → after cell on one line, and shows a fix in the pass colour', () => {
    const q = '<span class="ico ico--question" role="img" aria-label="Question" title="Question">⚠️</span>';
    const pass = '<span class="ico ico--pass" role="img" aria-label="Pass" title="Pass">✅</span>';
    expect(markChangeCells(`<td>${q} 14 · 18 → ${pass} 0</td>`)).toBe(
      `<td class="cell-change">${q} 14 · 18 <span class="change-to">→ ${pass} 0</span></td>`,
    );
    // A change that is not a pass stays on one line, uncoloured.
    expect(markChangeCells('<td>94 → 100</td>')).toBe('<td class="cell-change">94 → 100</td>');
    expect(markChangeCells('<td class="x">12:01:17 → 13:28:33</td>')).toBe(
      '<td class="cell-change x">12:01:17 → 13:28:33</td>',
    );
    // Prose that mentions an arrow, and long cells, wrap as usual.
    const prose = '<td>None; the decorative &quot;→&quot; glyph is exempt</td>';
    expect(markChangeCells(prose)).toBe(prose);
    const long = '<td>The score went from 94 → 100 after the fix was deployed</td>';
    expect(markChangeCells(long)).toBe(long);
  });

  it('moves each status icon’s title to data-tip for the portal’s instant tooltip', () => {
    const icon = (title: string) =>
      `<span class="ico ico--reminder" role="img" aria-label="Reminder" ${title}>ℹ️</span>`;
    expect(iconTips(`<td>${icon('title="A reminder, not a finding"')} 77 · 77</td>`)).toBe(
      `<td>${icon('data-tip="A reminder, not a finding"')} 77 · 77</td>`,
    );
    // Only the icons: any other title in the report is left alone.
    const other = '<abbr title="Web Content Accessibility Guidelines">WCAG</abbr>';
    expect(iconTips(other)).toBe(other);
  });

  it('keeps a pass check and its word on one line', () => {
    const icon = '<span class="ico ico--pass" role="img" aria-label="Pass" title="Pass">✅</span>';
    expect(keepPassTogether(`<td>${icon} Pass</td>`)).toBe(`<td>${icon} Pass</td>`);
    expect(keepPassTogether(`<td>${icon} Pass · 6 flags were a false positive</td>`)).toBe(
      `<td>${icon} Pass · 6 flags were a false positive</td>`,
    );
    expect(keepPassTogether(`<td>${icon} 0 in all four modes</td>`)).toBe(`<td>${icon} 0 in all four modes</td>`);
  });

  it('lifts the report’s title block off the top, so the portal’s panels can follow it', () => {
    const html = '<header id="title-block-header">\n<h1 class="title">T</h1>\n</header>\n<p class="sheets-note">x</p><h2 id="a">A</h2>';
    expect(splitTitleBlock(html)).toEqual({
      title: '<header id="title-block-header">\n<h1 class="title">T</h1>\n</header>',
      rest: '\n<p class="sheets-note">x</p><h2 id="a">A</h2>',
    });
    expect(splitTitleBlock('<p>no title</p>')).toEqual({ title: '', rest: '<p>no title</p>' });
  });

  it('outlines the report’s top-level sections and marks their headings', () => {
    const html =
      '<blockquote><h2 id="if-you-read-one-thing">If you read one thing</h2></blockquote>' +
      '<h2 id="contents">Contents</h2>' +
      '<h2 id="what-was-audited">1. What was audited &amp; when</h2><h3 id="sub">Sub</h3>' +
      '<h2 class="unnumbered" id="appendix">Appendix: <em>raw</em> evidence</h2>' +
      '<h2>No id, so no tile</h2>';
    const { html: out, sections } = outlineSections(html);
    expect(sections).toEqual([
      { id: 'if-you-read-one-thing', number: null, label: 'If you read one thing' },
      { id: 'what-was-audited', number: '1', label: 'What was audited & when' },
      { id: 'appendix', number: null, label: 'Appendix: raw evidence' },
    ]);
    expect(out).toContain('<h2 id="what-was-audited" class="section-heading">1. What was audited &amp; when</h2>');
    expect(out).toContain('<h2 class="section-heading unnumbered" id="appendix">');
    expect(out).toContain('<h2 id="contents">Contents</h2>');
    expect(out).toContain('<h3 id="sub">Sub</h3>');
  });

  it('takes the highest heading level below the title as the section level', () => {
    // The health check uses h1 for its sections, below its h1 title.
    const html = '<h1 id="tldr">TL;DR</h1><h2 id="detail">Detail</h2><h1 id="plan">The plan</h1>';
    expect(outlineSections(html).sections.map((s) => s.id)).toEqual(['tldr', 'plan']);
  });

  // WCAG 1.4.10: HTML_CodeSniffer warns on every <pre>, because preformatted
  // text may scroll in two directions (C32). A code block that wraps needs no
  // scrolling, so it is a plain block that keeps the code's line breaks (CSS
  // white-space: pre-wrap) — and needs no tabindex, having nothing to scroll.
  it('turns a preformatted block into a wrapping code block', () => {
    expect(wrappingCodeBlocks('<pre class="sourceCode json"><code>{}</code></pre>')).toBe(
      '<div class="code-block sourceCode json"><code>{}</code></div>',
    );
    expect(wrappingCodeBlocks('<pre tabindex="0">x</pre>')).toBe('<div class="code-block">x</div>');
    expect(wrappingCodeBlocks('<pre>a</pre><p>b</p><pre>c</pre>')).toBe(
      '<div class="code-block">a</div><p>b</p><div class="code-block">c</div>',
    );
  });

  it('colours trend arrows in text but never inside an attribute', () => {
    expect(colorTrends('<td title="up ▲">770 (▲ 13%) and ▼ 2</td>')).toBe(
      '<td title="up ▲">770 (<span class="trend-up">▲</span> 13%) and <span class="trend-down">▼</span> 2</td>',
    );
  });

  it('points links at the portal copy of a file the portal publishes', () => {
    const published = new Set(['audit.html', 'audit.llm.md', 'assets/tables/one.csv']);
    const html =
      '<a href="https://docs.example.org/audit.html" target="_blank" rel="noopener">audit</a> ' +
      '<a href="https://docs.example.org/audit.llm.md#top">text</a> ' +
      '<a href="https://docs.example.org/assets/tables/one.csv">csv</a>';
    expect(repointLinks(html, ['https://docs.example.org'], published)).toBe(
      '<a href="audit.html" target="_blank" rel="noopener">audit</a> ' +
        '<a href="audit.llm.md#top">text</a> ' +
        '<a href="assets/tables/one.csv">csv</a>',
    );
  });

  it('leaves links to unpublished files, and the bare site address, alone', () => {
    const html =
      '<a href="https://docs.example.org/notes.docx">notes</a> ' +
      '<a href="https://docs.example.org">docs.example.org</a> ' +
      '<a href="https://other.example.org/audit.html">elsewhere</a>';
    expect(repointLinks(html, ['https://docs.example.org'], new Set(['audit.html']))).toBe(html);
  });

  it('prepares a report end to end', () => {
    const html =
      '<html><head><style>x{}</style></head><body><p><a href="https://docs.example.org/a.html">a</a> ▲</p>' +
      '<table><tr><td>1</td></tr></table><pre>code</pre></body></html>';
    expect(
      prepareReport(html, { origins: ['https://docs.example.org'], published: new Set(['a.html']) }),
    ).toBe(
      '<p><a href="a.html">a</a> <span class="trend-up">▲</span></p>' +
        '<div class="table-scroll" tabindex="0"><table><caption class="u-visually-hidden">Table 1</caption><tr><td>1</td></tr></table></div>' +
        '<div class="code-block">code</div>',
    );
    // …and a table's fixed widths go with the rest of the report's styling.
    expect(prepareReport('<body><table><colgroup><col style="width: 50%" /></colgroup><tr><td>1</td></tr></table></body>')).toBe(
      '<div class="table-scroll" tabindex="0"><table><caption class="u-visually-hidden">Table 1</caption><tr><td>1</td></tr></table></div>',
    );
  });
});

// The Pa11y scrub of the portal (September 24, 2026): the three patterns
// HTML_CodeSniffer warned about in the reports' own markup, each answered in
// the transform rather than in every report.
describe('docs portal: HTML_CodeSniffer patterns in report markup', () => {
  // H39.3: a data table should have a caption. pandoc writes none for a
  // Markdown table, so each table is captioned from the heading above it,
  // visually hidden, and numbered when a heading has several.
  it('captions every table from the heading above it', () => {
    const html =
      '<h2 id="scores">3. Scores</h2><table><thead><tr><th>A</th></tr></thead></table>' +
      '<p>x</p><table><tbody><tr><td>1</td></tr></tbody></table>';
    expect(addCaptions(html)).toBe(
      '<h2 id="scores">3. Scores</h2><table><caption class="u-visually-hidden">3. Scores</caption><thead><tr><th>A</th></tr></thead></table>' +
        '<p>x</p><table><caption class="u-visually-hidden">3. Scores (table 2)</caption><tbody><tr><td>1</td></tr></tbody></table>',
    );
  });

  it('leaves a captioned table alone and captions a table with no heading before it', () => {
    expect(addCaptions('<table><caption>Own</caption><tr><td>1</td></tr></table>')).toBe(
      '<table><caption>Own</caption><tr><td>1</td></tr></table>',
    );
    expect(addCaptions('<table class="x"><tr><td>1</td></tr></table>')).toBe(
      '<table class="x"><caption class="u-visually-hidden">Table 1</caption><tr><td>1</td></tr></table>',
    );
  });

  // H42: a paragraph that is nothing but one emphasis element (strong, em, b,
  // i or u) "should be a heading if it is intended as one". These are the
  // reports' summary lines and asides, not headings, so they keep their look
  // through a class instead of the emphasis element.
  it('a paragraph that is only bold text keeps its weight without emphasis markup', () => {
    expect(emphasisOnlyParagraphs('<p><strong>All done.</strong></p>')).toBe('<p class="p-lead">All done.</p>');
    expect(emphasisOnlyParagraphs('<p class="x"><strong>All <a href="#a">done</a>.</strong></p>')).toBe(
      '<p class="p-lead x">All <a href="#a">done</a>.</p>',
    );
    expect(emphasisOnlyParagraphs('<p><strong>Note.</strong> More words.</p>')).toBe(
      '<p><strong>Note.</strong> More words.</p>',
    );
  });

  it('a paragraph that is only italic text keeps its slant the same way', () => {
    expect(emphasisOnlyParagraphs('<p><em>Weeks 4 to 7: no changes.</em></p>')).toBe(
      '<p class="p-note">Weeks 4 to 7: no changes.</p>',
    );
    expect(emphasisOnlyParagraphs('<p><em>(Two jobs are <strong>done</strong>.)</em></p>')).toBe(
      '<p class="p-note">(Two jobs are <strong>done</strong>.)</p>',
    );
    expect(emphasisOnlyParagraphs('<p><i>a</i></p><p><b>b</b></p>')).toBe(
      '<p class="p-note">a</p><p class="p-lead">b</p>',
    );
  });

  it('unwraps bold inside italic, and italic inside bold, all the way down', () => {
    expect(emphasisOnlyParagraphs('<p><strong><em>Both.</em></strong></p>')).toBe(
      '<p class="p-note p-lead">Both.</p>',
    );
  });

  it('judges each paragraph on its own, whatever the paragraphs around it hold', () => {
    // A lazy match once ran from a mixed paragraph's <strong> to the next
    // bold-only paragraph's close, and the bold-only paragraph was skipped.
    expect(
      emphasisOnlyParagraphs('<p><strong>Note.</strong> More words.</p>\n<p><strong>All done.</strong></p>'),
    ).toBe('<p><strong>Note.</strong> More words.</p>\n<p class="p-lead">All done.</p>');
    expect(emphasisOnlyParagraphs('<p><strong>A</strong> and <strong>B</strong></p>')).toBe(
      '<p><strong>A</strong> and <strong>B</strong></p>',
    );
  });

  // H48: an element with more than one link child "should be a list" — even a
  // sentence with two links in it. A link inside a sentence is wrapped, so
  // the paragraph has no run of link children; a lone link is left alone.
  it('wraps the links of a paragraph that has more than one', () => {
    expect(separateProseLinks('<p>See <a href="a">A</a> and <a href="b">B</a>.</p>')).toBe(
      '<p>See <span class="prose-link"><a href="a">A</a></span> and <span class="prose-link"><a href="b">B</a></span>.</p>',
    );
    expect(separateProseLinks('<p>See <a href="a">A</a>.</p>')).toBe('<p>See <a href="a">A</a>.</p>');
    expect(separateProseLinks('<td><a href="a">A</a> · <a href="b">B</a></td>')).toBe(
      '<td><a href="a">A</a> · <a href="b">B</a></td>',
    );
  });

  it('runs all three on every report it prepares', () => {
    const out = prepareReport(
      '<body><h2 id="s">S</h2><p><strong>Lead.</strong></p><p><a href="a">A</a> <a href="b">B</a></p><table><tr><td>1</td></tr></table></body>',
    );
    expect(out).toContain('<caption class="u-visually-hidden">S</caption>');
    expect(out).toContain('<p class="p-lead">Lead.</p>');
    expect(out).toContain('<span class="prose-link"><a href="a">A</a></span>');
  });
});
