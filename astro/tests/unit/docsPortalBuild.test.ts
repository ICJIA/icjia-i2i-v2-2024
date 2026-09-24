import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generate } from '../../docs-portal/build.mjs';
import { PortalError } from '../../docs-portal/lib/manifest.mjs';

// The generator end to end, from a small fixture: what it publishes, what it
// refuses to publish, and that a production build publishes nothing. The last
// test builds the real docs.json against the real reports in docs/v3/.

const REAL_PORTAL = fileURLToPath(new URL('../../docs-portal/', import.meta.url));
const quiet = () => {};

let root: string;
let portalDir: string;
let sourceDir: string;
let outDir: string;

const put = (file: string, content: string | Buffer) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-portal-'));
  portalDir = path.join(root, 'portal');
  sourceDir = path.join(root, 'source');
  outDir = path.join(root, 'out');

  // The real templates, so the fixture exercises what ships.
  for (const f of ['layout.html', 'styles.css']) {
    put(path.join(portalDir, f), fs.readFileSync(path.join(REAL_PORTAL, f)));
  }
  put(path.join(portalDir, 'assets/og/cover.png'), Buffer.from('png'));
  put(
    path.join(portalDir, 'docs.json'),
    JSON.stringify({
      site: {
        title: 'Fixture Docs',
        description: 'Fixture reports.',
        url: 'https://preview.example.org',
        image: '/docs/assets/og/cover.png',
        rewriteOrigins: ['https://docs.example.org'],
      },
      sections: [
        {
          slug: 'v3',
          title: 'Fixture section',
          description: 'Two fixture reports.',
          category: 'Websites',
          source: '../source',
          url: 'https://preview.example.org',
          image: '/docs/assets/og/cover.png',
          pages: [
            { slug: 'report', title: 'Report', description: 'Weekly.', file: 'report.html', updated: '2026-09-23', badge: 'latest-week', downloads: [{ kind: 'docx', file: 'report.docx' }], highlights: [{ value: '0', label: 'failures' }] },
            { slug: 'audit', title: 'Audit', description: 'Audit.', file: 'audit.html', updated: '2026-09-22', downloads: [{ kind: 'zip', file: 'tables/all.zip' }], companions: ['audit-screens.html', 'tables'] },
          ],
        },
      ],
    }),
  );

  put(
    path.join(sourceDir, 'report.html'),
    `<!DOCTYPE html><html><head><style>body{background:#f5e7de}</style></head><body>
<header id="title-block-header"><h1 class="title">Fixture Report</h1></header>
<h3 id="w2">Week 2 · August 9–15, 2026</h3>
<h3 id="w1">Week 1 · August 2–8, 2026</h3>
<p>See <a href="https://docs.example.org/audit.html">the audit</a> and <a href="https://docs.example.org/notes.docx">the notes</a>.</p>
<table><tr><td>1</td></tr></table>
</body></html>`,
  );
  put(path.join(sourceDir, 'report.docx'), Buffer.alloc(2048));
  put(
    path.join(sourceDir, 'audit.html'),
    `<!DOCTYPE html><html><head></head><body>
<header id="title-block-header"><h1 class="title">Fixture Audit</h1></header>
<p><a href="audit-screens.html">gallery</a> <a href="tables/one.csv" download>csv</a></p>
</body></html>`,
  );
  put(path.join(sourceDir, 'audit-screens.html'), '<!DOCTYPE html><html><body><p>Screens</p></body></html>');
  put(path.join(sourceDir, 'tables/one.csv'), 'a,b\n1,2\n');
  put(path.join(sourceDir, 'tables/all.zip'), Buffer.alloc(1500));
  // Beside the reports but not in the manifest — must never be published.
  put(path.join(sourceDir, 'MERGE-CHECKLIST.md'), 'cc someone@illinois.gov\n');
});

afterEach(() => {
  fs.rmSync(root, { recursive: true, force: true });
});

const build = (context = 'branch-deploy') => generate({ portalDir, outDir, context, log: quiet });
const read = (rel: string) => fs.readFileSync(path.join(outDir, rel), 'utf8');

describe('docs portal: generator', () => {
  it('writes nothing on a production build, and clears what an earlier build left', () => {
    put(path.join(outDir, 'stale.html'), 'old');
    expect(build('production')).toEqual({ skipped: true, files: [] });
    expect(fs.existsSync(outDir)).toBe(false);
  });

  it('builds on production when told to — for the docs site, whose production branch is v3', () => {
    expect(generate({ portalDir, outDir, context: 'production', ignoreContext: true, log: quiet }).skipped).toBe(false);
    expect(fs.existsSync(path.join(outDir, 'v3/report.html'))).toBe(true);
  });

  it('publishes the pages, the download and the companions — and nothing else', () => {
    expect(build().files).toEqual([
      'assets/og/cover.png',
      'assets/portal.css',
      'index.html',
      'v3/audit-screens.html',
      'v3/audit.html',
      'v3/index.html',
      'v3/report.docx',
      'v3/report.html',
      'v3/tables/all.zip',
      'v3/tables/one.csv',
    ]);
  });

  it('wraps each report in the portal shell, without the report’s own styles', () => {
    build();
    const html = read('v3/report.html');
    expect(html).toContain('<meta name="robots" content="noindex, nofollow" />');
    expect(html).toContain('<link rel="canonical" href="https://preview.example.org/docs/v3/report.html" />');
    expect(html).toContain('<nav class="breadcrumb" aria-label="Breadcrumb">');
    expect(html).toContain('<article class="report">');
    expect(html).toContain('<div class="prose-doc report__title">');
    expect(html).toContain('Fixture Report');
    expect(html).toContain('<div class="table-scroll" tabindex="0"><table>');
    expect(html).not.toContain('#f5e7de');
    expect(html).not.toMatch(/<script\b/i);
  });

  it('points links at the portal’s copy only when the portal publishes the file', () => {
    build();
    const html = read('v3/report.html');
    expect(html).toContain('<a href="audit.html">the audit</a>');
    expect(html).toContain('<a href="https://docs.example.org/notes.docx">the notes</a>');
  });

  it('shows when each report was last updated, on its card and its page, and the weekly report’s latest week', () => {
    build();
    const landing = read('v3/index.html');
    expect(landing).toContain('<p class="doc-card__date"><time datetime="2026-09-23">Updated September 23, 2026</time></p>');
    expect(landing).toContain('<time datetime="2026-09-22">Updated September 22, 2026</time>');
    expect(landing).toContain('<p class="doc-card__eyebrow">Latest: Week 2 · August 9–15, 2026</p>');
    expect(read('v3/report.html')).toContain('Last updated <time datetime="2026-09-23">September 23, 2026</time>');
    expect(read('index.html')).toContain('Updated <b><time datetime="2026-09-23">September 23, 2026</time></b>');
  });

  it('offers each download as a tile, and publishes a download inside a companion folder once', () => {
    build();
    expect(read('v3/report.html')).toContain('<a class="download download--docx" href="report.docx" download>');
    expect(read('v3/report.html')).toContain('<span class="download__meta">.docx · 2 KB</span>');
    expect(read('v3/audit.html')).toContain('<a class="download download--zip" href="tables/all.zip" download>');
  });

  it('gives every report section a tile that jumps to it', () => {
    build();
    const html = read('v3/report.html');
    expect(html).toContain('<a class="contents__tile" href="#w2">');
    expect(html).toContain('<h3 id="w2" class="section-heading">');
    expect(html).toContain('<a class="to-contents" href="#portal-contents">');
  });

  it('refuses to publish an email address, and leaves nothing behind', () => {
    put(path.join(sourceDir, 'tables/two.csv'), 'contact\na.person@illinois.gov\n');
    expect(() => build()).toThrow(PortalError);
    expect(() => build()).toThrow(/v3\/tables\/two\.csv: contains an email address/);
    expect(fs.existsSync(outDir)).toBe(false);
  });

  it('refuses to publish a script', () => {
    put(path.join(sourceDir, 'audit.html'), '<html><body><p>x</p><script>alert(1)</script></body></html>');
    expect(() => build()).toThrow(/v3\/audit\.html: contains a <script>/);
  });

  it('fails when a file the manifest names is missing', () => {
    fs.rmSync(path.join(sourceDir, 'audit-screens.html'));
    expect(() => build()).toThrow(/companion not found: .*audit-screens\.html/);
  });

  it('fails when the weekly report names no week', () => {
    put(path.join(sourceDir, 'report.html'), '<html><body><p>No diary.</p></body></html>');
    expect(() => build()).toThrow(/names no diary week/);
  });

  it('builds the real docs.json against the real reports', () => {
    const real = path.join(root, 'real');
    const { files } = generate({ outDir: real, context: 'dev', log: quiet });
    for (const f of [
      'index.html',
      'v3/index.html',
      'v3/i2i-content-checklist.html',
      'v3/i2i-content-checklist.docx',
      'v3/i2i-content-checklist.llm.md',
      'assets/og/v3-content-checklist.png',
      'v3/MERGE-CHECKLIST.html',
      'v3/MERGE-CHECKLIST.docx',
      'v3/MERGE-CHECKLIST.llm.md',
      'v3/MERGE-CHECKLIST.md',
      'assets/og/v3-merge-checklist.png',
      'v3/i2i-v3-progress-report-v1.1.html',
      'v3/i2i-v3-progress-report-v1.1.docx',
      'v3/IDS-accessibility-assessment-i2i-v3draft.html',
      'v3/IDS-accessibility-assessment-i2i-v3draft-screens.html',
      'v3/assets/audit/tables/all-tables.zip',
      'v3/i2i-website-health-check.html',
      'v3/i2i-website-health-check.llm.md',
      'assets/portal.css',
      'assets/og/v3.png',
    ]) {
      expect(files).toContain(f);
    }
    // The working files beside the reports stay out: the security review, the
    // annotations, the scripts and styles, and any local email draft. The merge checklist is published
    // since 2026-09-24, with every address taken out of it.
    expect(files.some((f) => /-email\.|annotations|publish\.sh|report\.css|security-review/i.test(f))).toBe(false);
    const landing = fs.readFileSync(path.join(real, 'v3/index.html'), 'utf8');
    const titles = [...landing.matchAll(/<h2 class="doc-card__title">([^<]*)<\/h2>/g)].map((m) => m[1]);
    // The content checklist leads: it is where people are sent to see what i2i
    // still has to supply. The merge checklist follows: the two to-do lists
    // first, then the reports.
    expect(titles).toEqual([
      'What i2i Needs to Do',
      'Merge Checklist',
      'Progress Report',
      'IDS Accessibility Assessment',
      'Website Health Check',
    ]);
  });
});
