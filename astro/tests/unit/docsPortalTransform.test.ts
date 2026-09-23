import { describe, expect, it } from 'vitest';
import {
  colorTrends,
  extractBody,
  focusableCodeBlocks,
  prepareReport,
  repointLinks,
  wrapTables,
} from '../../docs-portal/lib/transform.mjs';

describe('docs portal: report transforms', () => {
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

  it('makes code blocks focusable unless they already say otherwise', () => {
    expect(focusableCodeBlocks('<pre class="sourceCode json"><code>{}</code></pre>')).toBe(
      '<pre tabindex="0" class="sourceCode json"><code>{}</code></pre>',
    );
    expect(focusableCodeBlocks('<pre tabindex="-1">x</pre>')).toBe('<pre tabindex="-1">x</pre>');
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
        '<div class="table-scroll" tabindex="0"><table><tr><td>1</td></tr></table></div>' +
        '<pre tabindex="0">code</pre>',
    );
  });
});
