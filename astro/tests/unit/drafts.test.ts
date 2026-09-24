// src/drafts/ holds pages written and checked but deliberately not published:
// nothing under it is routed, listed or linked. The accessibility statement
// (September 24, 2026) is the first. IDS's classification workbook counts the
// draft site's pages, so a page that quietly appears would be a discrepancy;
// these tests fail the moment a draft is copied into src/pages/ or turns up
// in a build.
//
// The build checks run after `pnpm build` and are skipped when dist/ is
// missing, as in build.test.ts.

import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const astroDir = path.dirname(fileURLToPath(new URL('../../package.json', import.meta.url)));
const srcDir = path.join(astroDir, 'src');
const distDir = path.join(astroDir, 'dist');

const DRAFTS = [
  {
    name: 'accessibility statement',
    draft: 'drafts/accessibility/index.astro',
    // Every place the page would become public if it were routed.
    pages: ['pages/accessibility.astro', 'pages/accessibility/index.astro'],
    route: '/accessibility/',
  },
];

describe('drafts stay unpublished', () => {
  it('each draft exists, with a note on how to publish it', () => {
    expect(existsSync(path.join(srcDir, 'drafts', 'README.md'))).toBe(true);
    for (const d of DRAFTS) {
      expect(existsSync(path.join(srcDir, d.draft)), d.name).toBe(true);
    }
  });

  it('no draft has a copy under src/pages/', () => {
    for (const d of DRAFTS) {
      for (const p of d.pages) expect(existsSync(path.join(srcDir, p)), p).toBe(false);
    }
  });

  it('nothing links to a draft: not the menus, not the search index, not another page', () => {
    const files = [];
    const walk = (dir) => {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) {
          if (e.name !== 'drafts') walk(full);
        } else if (/\.(astro|ts|json|md)$/.test(e.name)) files.push(full);
      }
    };
    walk(srcDir);
    for (const d of DRAFTS) {
      const hits = files.filter((f) => readFileSync(f, 'utf8').includes(`"${d.route}"`) || readFileSync(f, 'utf8').includes(`'${d.route}'`));
      expect(hits.map((f) => path.relative(srcDir, f)), `links to ${d.route}`).toEqual([]);
    }
  });

  // The accessibility statement must not claim testing that has not happened:
  // no screen-reader testing has been done on the draft site (as of September
  // 2026), and the statement says so rather than implying otherwise.
  it('the accessibility statement claims no screen-reader testing', () => {
    const html = readFileSync(path.join(srcDir, 'drafts/accessibility/index.astro'), 'utf8');
    // "has not yet been tested with screen readers" is the one allowed form.
    const claims = html.match(
      /(?<!not (yet )?been )tested (by|with) (a )?screen[- ]reader|screen[- ]reader (testing|tests) (was|were|has been|have been) (done|carried out|completed)|with (JAWS|VoiceOver|NVDA)/gi,
    );
    expect(claims).toBeNull();
    expect(html).toMatch(/has not yet been tested with screen readers|not yet been carried out/i);
  });
});

describe.skipIf(!existsSync(distDir))('drafts stay out of the build', () => {
  it('no draft route is built', () => {
    for (const d of DRAFTS) {
      expect(existsSync(path.join(distDir, d.route.replace(/^\//, ''), 'index.html')), d.route).toBe(false);
    }
  });

  it('no draft route is in the sitemap', () => {
    const sitemap = readFileSync(path.join(distDir, 'sitemap-0.xml'), 'utf8');
    for (const d of DRAFTS) expect(sitemap.includes(d.route), d.route).toBe(false);
  });
});
