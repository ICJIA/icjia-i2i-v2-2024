import { describe, expect, it } from 'vitest';
import {
  PortalError,
  isSafeRelativePath,
  validateManifest,
} from '../../docs-portal/lib/manifest.mjs';

const valid = () => ({
  site: {
    title: 'i2i v3 Documentation',
    description: 'Reports.',
    url: 'https://v3--i2i.netlify.app',
    image: '/docs/assets/og/v3.png',
    rewriteOrigins: ['https://i2i-docs.netlify.app'],
  },
  sections: [
    {
      slug: 'v3',
      title: 'i2i v3 website rebuild',
      description: 'The rebuild.',
      category: 'Websites',
      source: '../../docs/v3',
      url: 'https://v3--i2i.netlify.app',
      image: '/docs/assets/og/v3.png',
      pages: [
        {
          slug: 'progress-report',
          title: 'Progress Report',
          description: 'Weekly.',
          file: 'report.html',
          updated: '2026-09-23',
          badge: 'latest-week',
          downloads: [{ kind: 'docx', file: 'report.docx' }, { kind: 'llm', file: 'report.llm.md' }],
          highlights: [{ value: '0', label: 'accessibility failures' }],
        },
        {
          slug: 'audit',
          title: 'Audit',
          description: 'Audit.',
          file: 'audit.html',
          updated: '2026-09-22',
          downloads: [{ kind: 'zip', file: 'assets/audit/tables/all-tables.zip' }, { kind: 'gallery', file: 'audit-screens.html' }],
          companions: ['assets/audit/tables'],
        },
      ],
    },
  ],
});

/** A valid manifest with one change applied. */
const withChange = (change: (m: any) => void) => {
  const m: any = valid();
  change(m);
  return m;
};

describe('docs portal: manifest rules', () => {
  it('accepts the shape docs.json uses', () => {
    expect(() => validateManifest(valid())).not.toThrow();
  });

  it.each([
    ['site.url is required', (m: any) => delete m.site.url],
    ['site.image is required', (m: any) => delete m.site.image],
    ['site.url must be an https:// origin', (m: any) => (m.site.url = 'https://v3--i2i.netlify.app/')],
    ['site.rewriteOrigins must be an array of https:// origins', (m: any) => (m.site.rewriteOrigins = ['http://x.org'])],
    ['non-empty sections', (m: any) => (m.sections = [])],
    ['sections[0].source is required', (m: any) => delete m.sections[0].source],
    ['"assets" is reserved', (m: any) => (m.sections[0].slug = 'assets')],
    ['duplicate section slug', (m: any) => m.sections.push(structuredClone(m.sections[0]))],
    ['url must be an https:// URL', (m: any) => (m.sections[0].url = 'ftp://x')],
    ['image must be a path under /docs/assets/og/', (m: any) => (m.sections[0].image = '/assets/og/v3.png')],
    ['pages[1].file is required', (m: any) => delete m.sections[0].pages[1].file],
    ['plain .html file name', (m: any) => (m.sections[0].pages[1].file = 'sub/audit.html')],
    ['plain .html file name', (m: any) => (m.sections[0].pages[1].file = 'index.html')],
    ['duplicate page file', (m: any) => (m.sections[0].pages[1].file = 'REPORT.html')],
    ['duplicate page slug', (m: any) => (m.sections[0].pages[1].slug = 'progress-report')],
    ['updated must be YYYY-MM-DD', (m: any) => delete m.sections[0].pages[1].updated],
    ['updated must be YYYY-MM-DD', (m: any) => (m.sections[0].pages[1].updated = '9/22/2026')],
    ['"date" is now "updated"', (m: any) => (m.sections[0].pages[1].date = '2026-09-22')],
    ['"download" is now "downloads"', (m: any) => (m.sections[0].pages[0].download = 'report.docx')],
    ['badge must be "latest-week"', (m: any) => (m.sections[0].pages[0].badge = 'newest')],
    ['downloads must be an array', (m: any) => (m.sections[0].pages[0].downloads = 'report.docx')],
    ['kind must be one of', (m: any) => (m.sections[0].pages[0].downloads[0].kind = 'pdf')],
    ['must end in .docx', (m: any) => (m.sections[0].pages[0].downloads[0].file = 'report.pdf')],
    ['must end in .llm.md', (m: any) => (m.sections[0].pages[0].downloads[1].file = 'report.md')],
    ['lists "docx" twice', (m: any) => m.sections[0].pages[0].downloads.push({ kind: 'docx', file: 'other.docx' })],
    ['must be a relative path inside the section', (m: any) => (m.sections[0].pages[0].downloads[0].file = '../x.docx')],
    ['highlights must be 1 to 4', (m: any) => (m.sections[0].pages[0].highlights = [])],
    ['highlights[0] needs a value and a label', (m: any) => (m.sections[0].pages[0].highlights = [{ value: '0' }])],
    ['must be a relative path inside the section', (m: any) => (m.sections[0].pages[1].companions = ['../MERGE-CHECKLIST.md'])],
    ['must be a relative path inside the section', (m: any) => (m.sections[0].pages[1].companions = ['/etc/passwd'])],
    ['must not be index.html', (m: any) => (m.sections[0].pages[1].companions = ['index.html'])],
  ])('rejects a manifest where: %s', (message, change) => {
    expect(() => validateManifest(withChange(change))).toThrow(PortalError);
    expect(() => validateManifest(withChange(change))).toThrow(message);
  });

  it('knows a path that stays inside its directory', () => {
    expect(isSafeRelativePath('assets/audit/tables')).toBe(true);
    expect(isSafeRelativePath('report.md')).toBe(true);
    for (const bad of ['', '/abs', '../up', 'a/../b', 'a//b', 'a/', './a', 'c:\\x', 'a\\b', 'https://x']) {
      expect(isSafeRelativePath(bad), bad).toBe(false);
    }
  });
});
