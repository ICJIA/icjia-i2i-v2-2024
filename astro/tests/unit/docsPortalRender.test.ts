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
  date: '2026-09-20',
  badge: { iso: null, text: 'Week 8 · September 20–26, 2026' },
  download: { href: 'report.docx', bytes: 372297 },
  ...over,
});

const section = () => ({
  slug: 'v3',
  title: 'i2i v3 website rebuild',
  description: 'The rebuild & its reports.',
  category: 'Websites',
  url: 'https://v3--i2i.netlify.app',
  image: '/docs/assets/og/v3.png',
  date: '2026-09-22',
  pages: [
    page(),
    page({
      slug: 'audit',
      title: 'IDS Accessibility Assessment',
      file: 'audit.html',
      date: '2026-09-22',
      badge: { iso: '2026-09-22', text: 'September 22, 2026' },
      download: null,
    }),
    page({
      slug: 'health',
      title: 'Website Health Check',
      file: 'health.html',
      date: '2026-07-23',
      badge: { iso: '2026-07-23', text: 'July 23, 2026' },
      download: null,
    }),
  ],
});

const card = (over: Record<string, unknown> = {}) =>
  cardHtml({
    href: '/docs/v3/a.html',
    cover: '',
    eyebrow: '',
    badge: { iso: '2026-09-22', text: 'September 22, 2026' },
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

  it('dates a card with <time>, and shows a week label as plain text', () => {
    expect(card()).toContain(
      '<p class="doc-card__date"><time datetime="2026-09-22">September 22, 2026</time></p>',
    );
    expect(card({ badge: { iso: null, text: 'Week 8 · September 20–26, 2026' } })).toContain(
      '<p class="doc-card__date">Week 8 · September 20–26, 2026</p>',
    );
  });

  it('gives a card one link, named for screen readers, at the heading level asked for', () => {
    const html = card({ title: 'Report & more' });
    expect(html).toContain('<h2 class="doc-card__title">Report &amp; more</h2>');
    expect(html).toContain(
      '<a class="doc-card__cta" href="/docs/v3/a.html">Read more<span class="u-visually-hidden">: Report &amp; more</span>',
    );
    expect(html.match(/<a /g)).toHaveLength(1);
  });

  it('lists a section’s reports in manifest order, as h2 cards when there are no category headings', () => {
    const html = sectionMain(section());
    const titles = [...html.matchAll(/<h2 class="doc-card__title">([^<]*)<\/h2>/g)].map((m) => m[1]);
    expect(titles).toEqual(['Progress Report', 'IDS Accessibility Assessment', 'Website Health Check']);
    expect(html).toContain('<a href="/docs/">Docs</a>');
    expect(html).toContain(
      '<span class="breadcrumb__current" aria-current="page">i2i v3 website rebuild</span>',
    );
    expect(html).toContain('href="/docs/v3/report.html"');
    expect(html).not.toContain('card-group__head');
  });

  it('builds the portal home: counts, newest date, one card per section under its category', () => {
    const html = homeMain({ description: 'Reports, collected.' }, [section()]);
    expect(html).toContain('<h1>Documentation</h1>');
    expect(html).toContain('<p class="hero__lead">Reports, collected.</p>');
    expect(html).toContain('<b>1</b> section');
    expect(html).toContain('<b>3</b> documents');
    expect(html).toContain('Updated <b><time datetime="2026-09-22">September 22, 2026</time></b>');
    expect(html).toContain('<h2 class="card-group__title">Websites</h2>');
    expect(html).toContain('<h3 class="doc-card__title">');
    expect(html).toContain('<a class="doc-card__cta" href="/docs/v3/">');
    expect(html).toContain('<p class="doc-card__eyebrow">3 documents</p>');
  });

  it('wraps a report: breadcrumb, Word download, the report, a way back', () => {
    const s = section();
    const html = docMain(s, s.pages[0], '<p>Body</p>');
    expect(html).toContain('<a href="/docs/v3/">i2i v3 website rebuild</a>');
    expect(html).toContain('<span class="breadcrumb__current" aria-current="page">Progress Report</span>');
    expect(html).toContain('<a class="doc-tools__download" href="report.docx" download>');
    expect(html).toContain('.docx · 364 KB');
    expect(html).toContain('<article class="prose-doc">\n<p>Body</p>\n</article>');
    expect(html).toContain('<a href="/docs/v3/">&larr; Back to i2i v3 website rebuild</a>');
    expect(docMain(s, s.pages[1], '<p>x</p>')).not.toContain('doc-tools');
  });

  it('fills the layout, inserting a report’s "$" literally', () => {
    const layout =
      '<title>{{TITLE}}</title><link href="{{CANONICAL}}"><i>{{CSSV}}</i><main>{{MAIN}}</main>' +
      '<p>{{YEAR}}</p><meta content="{{DESCRIPTION}}"><meta content="{{OG_IMAGE}}">';
    const out = renderLayout(layout, {
      title: 'A & B',
      description: 'Say "hi"',
      canonical: 'https://x.org/docs/',
      ogImage: 'https://x.org/o.png',
      main: '<p>$1 and $& cost</p>',
      year: 2026,
      cssVersion: 'abc123',
    });
    expect(out).toBe(
      '<title>A &amp; B</title><link href="https://x.org/docs/"><i>abc123</i><main><p>$1 and $& cost</p></main>' +
        '<p>2026</p><meta content="Say &quot;hi&quot;"><meta content="https://x.org/o.png">',
    );
  });
});
