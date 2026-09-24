import { describe, expect, it } from 'vitest';
import {
  cardHtml,
  docMain,
  formatBytes,
  homeMain,
  renderLayout,
  sectionMain,
} from '../../docs-portal/lib/render.mjs';

const page = (over: Record<string, unknown> = {}) => ({
  slug: 'progress-report',
  title: 'Progress Report',
  description: 'Weekly.',
  file: 'report.html',
  image: '/docs/assets/og/pr.png',
  updated: '2026-09-23',
  week: 'Week 8 · September 20–26, 2026',
  downloads: [
    { kind: 'llm', href: 'report.llm.md', bytes: 99330 },
    { kind: 'docx', href: 'report.docx', bytes: 372297 },
    { kind: 'md', href: 'report.md', bytes: 95998 },
  ],
  highlights: [{ value: '0', label: 'accessibility failures' }],
  ...over,
});

const section = () => ({
  slug: 'v3',
  title: 'i2i v3 website rebuild',
  description: 'The rebuild & its reports.',
  category: 'Websites',
  url: 'https://v3--i2i.netlify.app',
  image: '/docs/assets/og/v3.png',
  date: '2026-09-23',
  pages: [
    page(),
    page({
      slug: 'audit',
      title: 'IDS Accessibility Assessment',
      file: 'audit.html',
      updated: '2026-09-22',
      week: null,
      downloads: [
        { kind: 'gallery', href: 'audit-screens.html', bytes: 59943 },
        { kind: 'zip', href: 'assets/audit/tables/all-tables.zip', bytes: 40000 },
        { kind: 'json', href: 'audit.json', bytes: 560310 },
      ],
      highlights: undefined,
    }),
    page({ slug: 'health', title: 'Website Health Check', file: 'health.html', updated: '2026-07-23', week: null, downloads: [], highlights: undefined }),
  ],
});

const card = (over: Record<string, unknown> = {}) =>
  cardHtml({
    href: '/docs/v3/a.html',
    cover: '',
    eyebrow: '',
    badge: { iso: '2026-09-22', text: 'Updated September 22, 2026' },
    title: 'A',
    summary: 'S',
    level: 2,
    ...over,
  });

describe('docs portal: markup', () => {
  it('sizes a download the way Finder does', () => {
    expect(formatBytes(372297)).toBe('364 KB');
    expect(formatBytes(512)).toBe('1 KB');
    expect(formatBytes(6 * 1024 * 1024)).toBe('6.0 MB');
  });

  it('gives a card one link, named for screen readers, at the heading level asked for', () => {
    const html = card({ title: 'Report & more' });
    expect(html).toContain('<p class="doc-card__date"><time datetime="2026-09-22">Updated September 22, 2026</time></p>');
    expect(html).toContain('<h2 class="doc-card__title">Report &amp; more</h2>');
    expect(html).toContain(
      // "about", not ":": Chrome puts a space before an inline-block span's
      // text when it names the link, so a colon would come out as "more : ".
      '<a class="doc-card__cta" href="/docs/v3/a.html"><span class="doc-card__cta-label">Read more<span class="u-visually-hidden"> about Report &amp; more</span></span>',
    );
    expect(html.match(/<a /g)).toHaveLength(1);
    expect(html).not.toContain('doc-card__formats');
  });

  it('lists a section’s reports in manifest order, each with its last update and formats', () => {
    const html = sectionMain(section());
    const titles = [...html.matchAll(/<h2 class="doc-card__title">([^<]*)<\/h2>/g)].map((m) => m[1]);
    expect(titles).toEqual(['Progress Report', 'IDS Accessibility Assessment', 'Website Health Check']);
    expect(html).toContain('<a href="/docs/">Docs</a>');
    expect(html).toContain('<time datetime="2026-09-23">Updated September 23, 2026</time>');
    expect(html).toContain('<time datetime="2026-07-23">Updated July 23, 2026</time>');
    expect(html).toContain('<p class="doc-card__eyebrow">Latest: Week 8 · September 20–26, 2026</p>');
    // Word first, then AI-ready text; the Markdown source is not a card chip.
    expect(html).toContain('<ul class="doc-card__formats" aria-label="Also available as"><li>Word</li><li>AI-ready text</li></ul>');
    expect(html).toContain('<li>JSON data</li><li>CSV tables</li><li>Screenshots</li>');
    expect(html).toContain('<ul class="how-to" aria-label="How to use these reports">');
    expect(html).toContain('<b>Ask an AI</b>');
    expect(html).not.toContain('card-group__head');
  });

  it('builds the portal home: counts, newest update, one card per section under its category', () => {
    const html = homeMain({ description: 'Reports, collected.' }, [section()]);
    expect(html).toContain('<h1>Documentation</h1>');
    expect(html).toContain('<b>1</b> section');
    expect(html).toContain('<b>3</b> documents');
    expect(html).toContain('Updated <b><time datetime="2026-09-23">September 23, 2026</time></b>');
    expect(html).toContain('<time datetime="2026-09-23">Updated September 23, 2026</time>');
    expect(html).toContain('<h2 class="card-group__title">Websites</h2>');
    expect(html).toContain('<a class="doc-card__cta" href="/docs/v3/">');
  });

  it('opens a report with its title, then last updated, at a glance, downloads and contents', () => {
    const s = section();
    const html = docMain(s, s.pages[0], {
      titleBlock: '<header id="title-block-header"><h1 class="title">T</h1></header>',
      body: '<h2 id="a" class="section-heading">A</h2>',
      sections: [
        { id: 'if-you-read', number: null, label: 'If you read one thing' },
        { id: 'where', number: '1', label: 'Where to look' },
      ],
    });
    const order = ['title-block-header', 'report__updated', 'portal-glance-title', 'portal-downloads-title', 'portal-contents', 'section-heading'];
    const at = order.map((k) => html.indexOf(k));
    expect(at.every((n) => n > -1)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    expect(html).toContain('Last updated <time datetime="2026-09-23">September 23, 2026</time>');
    expect(html).toContain('<span class="report__week">Latest diary entry: Week 8 · September 20–26, 2026</span>');
    expect(html).toContain('<span class="glance__value">0</span><span class="glance__label">accessibility failures</span>');
    // Word first; each tile says what the file is for, its type and size.
    expect(html.indexOf('download--docx')).toBeLessThan(html.indexOf('download--llm'));
    expect(html).toContain('<a class="download download--docx" href="report.docx" download>');
    expect(html).toContain('<span class="download__meta">.docx · 364 KB</span>');
    expect(html).toContain('<span class="download__meta">.llm.md · 97 KB</span>');
    expect(html).toContain('<a class="contents__tile" href="#where"><span class="contents__n">1</span><span class="contents__label">Where to look</span></a>');
    expect(html).toContain('<nav class="panel" id="portal-contents"');
    expect(html).toContain('<a class="to-contents" href="#portal-contents">');
    expect(html).toContain('<a href="/docs/v3/">&larr; Back to i2i v3 website rebuild</a>');
  });

  it('leaves out what a report does not have', () => {
    const s = section();
    const html = docMain(s, s.pages[2], { titleBlock: '', body: '<p>x</p>', sections: [] });
    expect(html).toContain('report__updated');
    for (const absent of ['report__week', 'portal-glance-title', 'portal-downloads-title', 'portal-contents', 'to-contents', 'report__title']) {
      expect(html).not.toContain(absent);
    }
    // The gallery is a page to open, not a file to save.
    const audit = docMain(s, s.pages[1], { body: '', sections: [] });
    expect(audit).toContain('<a class="download download--gallery" href="audit-screens.html">');
    expect(audit).toContain('<span class="download__meta">web page</span>');
  });

  it('fills the layout, inserting a report’s "$" literally', () => {
    const layout =
      '<title>{{TITLE}}</title><link href="{{CANONICAL}}"><i>{{CSSV}}</i><main>{{MAIN}}</main>' +
      '<p>{{YEAR}}</p><meta content="{{DESCRIPTION}}"><meta content="{{OG_IMAGE}}"><a href="{{SITE_URL}}/">';
    const out = renderLayout(layout, {
      title: 'A & B',
      description: 'Say "hi"',
      canonical: 'https://x.org/docs/',
      ogImage: 'https://x.org/o.png',
      main: '<p>$1 and $& cost</p>',
      year: 2026,
      cssVersion: 'abc123',
      siteUrl: 'https://x.org',
    });
    expect(out).toBe(
      '<title>A &amp; B</title><link href="https://x.org/docs/"><i>abc123</i><main><p>$1 and $& cost</p></main>' +
        '<p>2026</p><meta content="Say &quot;hi&quot;"><meta content="https://x.org/o.png"><a href="https://x.org/">',
    );
  });
});
