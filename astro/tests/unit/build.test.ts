// Build-output smoke tests.
//
// Confirms the static build emits the routes and assets we expect — sitemap,
// search index, and a representative sample of pages from each collection.
//
// Run after `pnpm build`. Skipped if dist/ doesn't exist so this test file
// is safe to include in `vitest run` even on a clean checkout.

import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const distDir = path.dirname(fileURLToPath(new URL('../../dist/', import.meta.url)));
const distPath = path.join(distDir, 'dist');
const distExists = existsSync(distPath);

describe.skipIf(!distExists)('build output', () => {
  it('emits homepage HTML', () => {
    expect(existsSync(path.join(distPath, 'index.html'))).toBe(true);
  });

  it('emits sitemap.xml + sitemap-index.xml + sitemap-0.xml', () => {
    expect(existsSync(path.join(distPath, 'sitemap.xml'))).toBe(true);
    expect(existsSync(path.join(distPath, 'sitemap-index.xml'))).toBe(true);
    expect(existsSync(path.join(distPath, 'sitemap-0.xml'))).toBe(true);
  });

  it('sitemap-0.xml lists at least 30 URLs', () => {
    const xml = readFileSync(path.join(distPath, 'sitemap-0.xml'), 'utf8');
    const urls = xml.match(/<loc>/g) ?? [];
    expect(urls.length).toBeGreaterThanOrEqual(30);
  });

  it('emits searchIndex.json with at least 30 entries', () => {
    const json = readFileSync(path.join(distPath, 'searchIndex.json'), 'utf8');
    const data = JSON.parse(json) as Array<unknown>;
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThanOrEqual(30);
  });

  it.each([
    'biographies/index.html',
    'biographies/clair-daney/index.html',
    'announcements/index.html',
    'spotlights/index.html',
    'spotlights/equiticity/index.html',
    'graduations/index.html',
    'cohorts/index.html',
    'contact/index.html',
    'program-overview/index.html',
    'resources/index.html',
    'search/index.html',
    '404.html',
  ])('emits %s', (relPath) => {
    expect(existsSync(path.join(distPath, relPath))).toBe(true);
  });

  // The page's h1 must be its first heading. Moving the contents box ahead
  // of the article (for Tab order, September 23) put its "Contents" h2 before
  // the h1 on /privacy/, and Pa11y (HTML_CodeSniffer G141, WCAG 1.3.1) warned
  // that the heading structure was not logically nested.
  it('on every page the first heading is the h1', () => {
    const offenders = builtPages()
      .map(({ route, html }) => {
        const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
        const first = main.match(/<h([1-6])[\s>]/)?.[1];
        return first === '1' ? null : `${route}: first heading is h${first ?? '(none)'}`;
      })
      .filter(Boolean);
    expect(offenders).toEqual([]);
  });

  // A missing page offers the ways on (the user's request, September 24,
  // 2026): Home, Search and Contact, as a list, under a heading that says what
  // happened rather than a bare "404" (WCAG 2.4.6).
  it('the 404 page names itself and offers Home, Search and Contact', () => {
    const html = readFileSync(path.join(distPath, '404.html'), 'utf8');
    const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
    expect(main).toMatch(/<h1[^>]*>\s*Page not found\s*<\/h1>/);
    const list = main.match(/<ul[^>]*class="nf-links[^"]*"[^>]*>[\s\S]*?<\/ul>/)?.[0] ?? '';
    for (const href of ['/', '/search/', '/contact/']) {
      expect(list, `a link to ${href}`).toContain(`href="${href}"`);
    }
  });

  it('homepage ships no component JS beyond the phone-menu closer', () => {
    // The one module script allowed is SiteNav's, a few hundred bytes that
    // close the phone menu when focus leaves it (WCAG 2.4.11). It is on every
    // page, the homepage included.
    const html = readFileSync(path.join(distPath, 'index.html'), 'utf8');
    const modules = html.match(/<script\s+type="module"[^>]*>[\s\S]*?<\/script>/g) ?? [];
    const others = modules.filter((s) => !s.includes('.mobile-menu'));
    expect(others).toEqual([]);
    expect(modules.length).toBeLessThanOrEqual(1);
  });

  it('the footer logo names its own link', () => {
    // The picture is the link's only content, so its alt text is the link's
    // name. An aria-label with alt="" reads the same to a screen reader, but
    // HTML_CodeSniffer reports it as an error on every page (H30.2).
    const html = readFileSync(path.join(distPath, 'index.html'), 'utf8');
    const link = html.match(/<a[^>]*href="https:\/\/icjia\.illinois\.gov"[^>]*>\s*<img[^>]*>/)?.[0] ?? '';
    expect(link).toMatch(/alt="Visit the Illinois Criminal Justice Information Authority/);
    expect(link).not.toContain('aria-label');
  });

  it('the spotlight website button has a focus ring that shows on white', () => {
    // i2i orange on the white card is 1.98:1; WCAG 1.4.11 asks for 3:1.
    const css = readFileSync(path.resolve(distPath, '../src/styles/global.css'), 'utf8');
    const rule = css.match(/\.detail-cta:focus-visible\s*\{[^}]*\}/)?.[0] ?? '';
    expect(rule).toContain('var(--color-i2i-navy)');
  });

  it('homepage has the OG image meta tag', () => {
    const html = readFileSync(path.join(distPath, 'index.html'), 'utf8');
    expect(html).toContain('og:image');
    expect(html).toContain('og-template.png');
  });

  it('homepage emits the LCP image as WebP with high fetchpriority', () => {
    // v0.2.0 replaced <picture src="/splash-revised_compressed*.png"> with
    // Astro's <Image> -> <img srcset> so the Sharp pipeline produces WebP.
    //
    // v3 went further: splash.png was a 704 KB raster with the wordmark and
    // tagline baked into the pixels. It is gone, replaced by the i2i logo mark
    // plus live HTML text, so the LCP candidate is now the logo. What this
    // test guards is unchanged in spirit — the eager hero image is WebP,
    // served via srcset rather than one pinned URL, at high fetchpriority.
    //
    // The asset is i2i-logo.png (1352x1380, alpha), not the former
    // i2iSmallFB.png (200x200, opaque white square) which was being upscaled
    // at desktop size and showed ragged edges.
    const html = readFileSync(path.join(distPath, 'index.html'), 'utf8');
    expect(html).toMatch(/<img[^>]+srcset="[^"]*\/_astro\/i2i-logo\.[\w-]+\.webp/);
    expect(html).toContain('fetchpriority="high"');
    // The baked-text raster must not come back.
    expect(html).not.toMatch(/\/_astro\/splash\.[\w-]+\.(webp|png)/);
  });

  it('homepage wordmark and tagline are real text, not pixels', () => {
    // The counterpart to the assertion above: the words that used to live
    // inside splash.png must be in the markup, where search engines, screen
    // readers, and translation tools can reach them.
    const html = readFileSync(path.join(distPath, 'index.html'), 'utf8');
    expect(html).toMatch(/<h1[^>]*>[\s\S]*Institute[\s\S]*Innovate[\s\S]*<\/h1>/);
    for (const word of ['Capacity', 'Equity', 'Grassroots', 'Community']) {
      expect(html).toContain(word);
    }
  });

  it('no <img> points at an absolute i2i.illinois.gov URL', () => {
    // Absolute production URLs are same-origin ONLY on production. On a branch
    // or preview deploy they are cross-origin and blocked outright by
    // `img-src 'self' data: https://i2i.icjia-api.cloud` in netlify.toml.
    //
    // This is exactly how every headshot-less bio broke on the v3 deploy:
    // absoluteMediaURL() fell back to https://i2i.illinois.gov/headshot.png
    // instead of /headshot.png. The failure is invisible on production, which
    // is what makes it worth pinning here.
    //
    // Absolute URLs elsewhere are fine and deliberate — og:image, canonical,
    // JSON-LD and the sitemap all require them. Only image sources are checked.
    const fs = require('node:fs') as typeof import('node:fs');
    const offenders: string[] = [];

    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith('.html')) {
          const html = fs.readFileSync(full, 'utf8');
          const hits = html.match(/<img[^>]*src="https:\/\/i2i\.illinois\.gov[^"]*"/g);
          if (hits) offenders.push(`${path.relative(distPath, full)}: ${hits[0]}`);
        }
      }
    };
    walk(distPath);

    expect(offenders).toEqual([]);
  });

  it('the no-headshot fallback resolves on any origin', () => {
    const html = readFileSync(
      path.join(distPath, 'biographies/andrea-gatewood/index.html'),
      'utf8',
    );
    expect(html).toContain('src="/headshot.png"');
  });

  it('search page loads Fuse.js bundle (the only page that ships JS)', () => {
    const html = readFileSync(path.join(distPath, 'search/index.html'), 'utf8');
    expect(/<script\s+type="module"\s+src="\/_astro\/search/.test(html)).toBe(true);
  });

  // -------------------------------------------------------------------
  //  Sitemap + SEO
  // -------------------------------------------------------------------
  //
  // These are invisible failures: a page missing from the sitemap, a stale
  // canonical, or a description that just repeats the title all render
  // perfectly and cost traffic silently. Asserted against the built HTML
  // rather than the source, because that is what a crawler actually reads.

  const SITE = 'https://i2i.illinois.gov';

  /** Every built page as { route, html }, excluding 404.html and the /docs/ portal. */
  const builtPages = (): Array<{ route: string; html: string }> => {
    const out: Array<{ route: string; html: string }> = [];
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          // The /docs/ portal (astro/docs-portal/) is copied in from public/:
          // noindex, deliberately outside the sitemap, its own canonicals. It
          // is not part of the site's SEO contract, so these checks skip it.
          if (full === path.join(distPath, 'docs')) continue;
          walk(full);
        } else if (entry.name === 'index.html') {
          out.push({
            route: `/${path.relative(distPath, full).replace(/index\.html$/, '')}`,
            html: readFileSync(full, 'utf8'),
          });
        }
      }
    };
    walk(distPath);
    return out;
  };

  /** Concatenated contents of a page's inline <style> blocks. */
  const inlineCss = (html: string) =>
    (html.match(/<style>([\s\S]*?)<\/style>/g) ?? [])
      .map((block) => block.slice(7, -8))
      .join('');

  const metaOf = (html: string, re: RegExp) => (html.match(re) ?? [])[1] ?? null;
  const titleOf = (html: string) => metaOf(html, /<title[^>]*>([\s\S]*?)<\/title>/);
  const descOf = (html: string) => metaOf(html, /<meta name="description" content="([^"]*)"/);

  it('every built page appears in the sitemap, and every sitemap URL is built', () => {
    const xml = readFileSync(path.join(distPath, 'sitemap-0.xml'), 'utf8');
    const listed = new Set([...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]!));
    const built = builtPages().map((p) => SITE + p.route);

    // Archived entries keep a noindex placeholder at their old address, and a
    // list page whose every entry is archived becomes one too (vacated); a
    // list with no current entry stays as it is but noindex (unlisted). All
    // are built on purpose and left out of the sitemap on purpose — as is
    // /archive/ itself (next test).
    const { archived, vacated, unlisted } = JSON.parse(
      readFileSync(path.join(distPath, 'archive', 'manifest.json'), 'utf8'),
    ) as { archived: { path: string }[]; vacated: { path: string }[]; unlisted: { path: string }[] };
    const archivedPaths = new Set<string>([...archived, ...vacated, ...unlisted].map((a) => SITE + a.path));
    archivedPaths.add(`${SITE}/archive/`);
    expect(
      built.filter((u) => !listed.has(u) && !archivedPaths.has(u)),
      'built but not in the sitemap',
    ).toEqual([]);
    expect([...listed].filter((u) => !built.includes(u)), 'in the sitemap but not built').toEqual(
      [],
    );
  });

  // /archive/ holds content kept for reference only (IDS's "Archive"
  // classification; the DOJ Title II exception for archived web content). It
  // stays out of search engines: not in the sitemap, noindex on the page, and
  // a noindex header for everything under /archive/, which also covers the
  // manifest.json a meta tag cannot reach.
  it('the archive is kept out of search engines', () => {
    const xml = readFileSync(path.join(distPath, 'sitemap-0.xml'), 'utf8');
    expect(xml, 'the sitemap lists /archive/').not.toContain(`${SITE}/archive/`);
    const html = readFileSync(path.join(distPath, 'archive', 'index.html'), 'utf8');
    expect(html).toMatch(/<meta name="robots" content="noindex/);
    const toml = readFileSync(path.join(distDir, '..', 'netlify.toml'), 'utf8');
    expect(toml).toMatch(/for = "\/archive\/\*"\s*\n\s*\[headers\.values\]\s*\n\s*X-Robots-Tag = "noindex"/);
  });

  it('visitor analytics load on production builds only', () => {
    // The Plausible tag reports to the i2i.illinois.gov dashboard from any
    // address it runs on, so the v3 draft carrying it counted reviewers as
    // live visitors (September 2026 health check). BaseLayout renders it only
    // when Netlify's CONTEXT is "production"; this checks the build at hand.
    const production = process.env['CONTEXT'] === 'production';
    const tagged = builtPages().filter(({ html }) => /<script\b[^>]*plausible\.icjia\.cloud/.test(html));
    expect(tagged.length, production ? 'production pages without analytics' : 'analytics on a non-production build').toBe(
      production ? builtPages().length : 0,
    );
  });

  it('the sitemap lists /grant-opportunities/ — i2i asked for it to stay', () => {
    // Retired in v3 as a 301 to Training & Technical Assistance, restored in
    // Week 8 when a manager checked the site map and found it missing.
    const xml = readFileSync(path.join(distPath, 'sitemap-0.xml'), 'utf8');
    expect(xml).toContain('/grant-opportunities/');
  });

  it('every page has a canonical matching its own URL', () => {
    // A canonical pointing anywhere but the page itself tells Google to index
    // something else instead — the most damaging single line of meta on a page.
    const wrong: string[] = [];
    for (const { route, html } of builtPages()) {
      const canonical = metaOf(html, /<link rel="canonical" href="([^"]*)"/);
      if (canonical !== SITE + route) wrong.push(`${route} -> ${canonical}`);
    }
    expect(wrong).toEqual([]);
  });

  it('every page has a title, and it carries the site name', () => {
    const bad: string[] = [];
    for (const { route, html } of builtPages()) {
      const title = titleOf(html);
      if (!title?.trim()) bad.push(`${route}: empty`);
      // The homepage names the site outright; every other page gets "| i2i".
      else if (!/i2i/i.test(title)) bad.push(`${route}: "${title}" does not name the site`);
    }
    expect(bad).toEqual([]);
  });

  it('no title exceeds the length Google truncates at', () => {
    // ~60-65 characters. Includes the site suffix, and catches the case that
    // actually happened: trailing whitespace in a Strapi title.
    const tooLong = builtPages()
      .map(({ route, html }) => ({ route, title: titleOf(html) ?? '' }))
      .filter((p) => p.title.length > 65)
      .map((p) => `${p.route}: ${p.title.length} chars`);
    expect(tooLong).toEqual([]);
  });

  it('no title carries leading, trailing, or doubled whitespace', () => {
    const messy = builtPages()
      .map(({ route, html }) => ({ route, title: titleOf(html) ?? '' }))
      .filter((p) => p.title !== p.title.replace(/\s+/g, ' ').trim())
      .map((p) => `${p.route}: "${p.title}"`);
    expect(messy).toEqual([]);
  });

  it('every page has a meta description that is not just its title again', () => {
    // "Resources" describing the page titled "Resources" gives a searcher
    // nothing, and Google discards it and writes its own snippet.
    const thin: string[] = [];
    for (const { route, html } of builtPages()) {
      const desc = descOf(html);
      const title = (titleOf(html) ?? '').replace(/\s*\|\s*i2i$/, '');
      if (!desc?.trim()) thin.push(`${route}: missing`);
      else if (desc.trim().toLowerCase() === title.trim().toLowerCase()) {
        thin.push(`${route}: description repeats the title ("${desc}")`);
      } else if (desc.trim().length < 40) {
        thin.push(`${route}: description only ${desc.trim().length} chars ("${desc}")`);
      }
    }
    expect(thin).toEqual([]);
  });

  it('no meta description exceeds the snippet limit', () => {
    const long = builtPages()
      .map(({ route, html }) => ({ route, d: descOf(html) ?? '' }))
      .filter((p) => p.d.length > 160)
      .map((p) => `${p.route}: ${p.d.length} chars`);
    expect(long).toEqual([]);
  });

  it('every page carries og:image, og:url and a twitter card', () => {
    const bad: string[] = [];
    for (const { route, html } of builtPages()) {
      if (!metaOf(html, /<meta property="og:image" content="([^"]*)"/)) bad.push(`${route}: og:image`);
      if (!metaOf(html, /<meta name="twitter:card" content="([^"]*)"/)) bad.push(`${route}: twitter:card`);
      const ogUrl = metaOf(html, /<meta property="og:url" content="([^"]*)"/);
      if (ogUrl !== SITE + route) bad.push(`${route}: og:url = ${ogUrl}`);
    }
    expect(bad).toEqual([]);
  });

  it('every page ships JSON-LD structured data', () => {
    const missing = builtPages()
      .filter(({ html }) => !html.includes('application/ld+json'))
      .map((p) => p.route);
    expect(missing).toEqual([]);
  });

  it('llms.txt points only at routes that actually exist', () => {
    // The AI-crawler manifest is hand-maintained, so it drifts silently. It
    // was still advertising /email/, a Nuxt route the Astro build never had.
    const llms = readFileSync(path.join(distPath, 'llms.txt'), 'utf8');
    const built = new Set(builtPages().map((p) => p.route));
    const dead = [...llms.matchAll(/https:\/\/i2i\.illinois\.gov(\/[^)\s]*)/g)]
      .map((m) => m[1]!)
      .filter((route) => !built.has(route));
    expect(dead).toEqual([]);
  });

  it('robots.txt allows crawling and points at the sitemap index', () => {
    const robots = readFileSync(path.join(distPath, 'robots.txt'), 'utf8');
    expect(robots).toMatch(/^User-agent:\s*\*/m);
    expect(robots).not.toMatch(/^Disallow:\s*\/\s*$/m);
    expect(robots).toContain(`Sitemap: ${SITE}/sitemap-index.xml`);
    expect(existsSync(path.join(distPath, 'sitemap-index.xml'))).toBe(true);
  });

  it('search results are titled the same as the pages they lead to', () => {
    // A result reading "Special Announcements" that opens a page titled
    // "Announcements" looks like the wrong link was followed.
    const index = JSON.parse(
      readFileSync(path.join(distPath, 'searchIndex.json'), 'utf8'),
    ) as Array<{ title: string; path: string; type: string }>;

    const pageTitle = new Map(
      builtPages().map((p) => [p.route, (titleOf(p.html) ?? '').replace(/\s*\|\s*i2i$/, '')]),
    );

    const mismatched = index
      .filter((e) => e.type === 'manual' && pageTitle.has(e.path))
      .filter((e) => e.title.trim() !== pageTitle.get(e.path)!.trim())
      .map((e) => `${e.path}: index says "${e.title}", page says "${pageTitle.get(e.path)}"`);
    expect(mismatched).toEqual([]);
  });

  // Site search covers the words on the pages, not a hand-typed keyword list.
  // It did not until the searchFullText integration: the eleven hand-coded
  // .astro routes shipped with rawText: '' and a few keywords apiece, so
  // searching for anything actually written on them found nothing. Hand-typed
  // keywords also rot silently on every edit, which is why these assert
  // coverage rather than the presence of any particular keyword.
  describe('search index full text', () => {
    const index = () =>
      JSON.parse(readFileSync(path.join(distPath, 'searchIndex.json'), 'utf8')) as Array<{
        title: string;
        path: string;
        rawText: string;
        summary: string;
        searchMeta: string;
      }>;

    // CMS `summary` is authored as markdown and consumed as plain text — card
    // copy, search results, and the meta/og description Google and social
    // previews render. One biography's summary begins `**Dr. Tasha Williams**`
    // and shipped those asterisks to all three.
    it('no unrendered markdown reaches a meta description', () => {
      // Scoped to the description tags and the index's own summary field, not
      // to the page source: `&laquo;&nbsp;Back to Home` in a template is
      // correct HTML, and an earlier version of this test flagged all 14
      // biography pages for it.
      const offenders: string[] = [];

      for (const { route, html } of builtPages()) {
        const metas = [
          metaOf(html, /<meta name="description" content="([^"]*)"/),
          metaOf(html, /<meta property="og:description" content="([^"]*)"/),
        ];
        if (metas.some((m) => m && /\*\*|^#{1,6}\s|\[[^\]]+\]\(/.test(m))) {
          offenders.push(route);
        }
      }
      for (const e of index()) {
        if (/\*\*|\[[^\]]+\]\(/.test(e.summary ?? '')) offenders.push(`index:${e.path}`);
      }

      expect(offenders).toEqual([]);
    });

    it('no entity name survives in the index as a searchable word', () => {
      // `&nbsp;` was being reduced to the bare word "nbsp" — a real, matchable
      // token appearing nowhere on the page.
      const names = /\b(nbsp|amp|quot|rsquo|lsquo|ldquo|rdquo|mdash|ndash|hellip|apos)\b/i;
      const offenders = index()
        .filter((e) => names.test(`${e.rawText} ${e.summary} ${e.title}`))
        .map((e) => e.path);
      expect(offenders).toEqual([]);
    });

    it('every entry carries the body text of its page', () => {
      const empty = index()
        .filter((e) => !e.rawText?.trim())
        .map((e) => e.path);
      expect(empty).toEqual([]);
    });

    it.each([
      ['Delrice', '/program-overview/'],
      ['Bella Ease', '/cohorts/'],
      ['Kidz Express', '/cohorts/'],
      ['Strategic relationships', '/program-overview/'],
    ])('%s is findable, and leads to %s', (term, route) => {
      const hits = index()
        .filter((e) =>
          [e.title, e.summary, e.searchMeta, e.rawText]
            .join(' ')
            .toLowerCase()
            .includes(term.toLowerCase()),
        )
        .map((e) => e.path);
      expect(hits).toContain(route);
    });

    // The notices are temporary. If they were indexed, they would make their
    // pages hits for words that vanish the moment the content arrives — and on
    // /cohorts/, 34 copies of "Logo needed" would swamp the 43 organization
    // names that are the reason anyone searches that page.
    it('excludes the scaffolding marked data-search-skip', () => {
      const cohorts = index().find((e) => e.path === '/cohorts/');
      expect(cohorts).toBeDefined();
      expect(cohorts!.rawText).not.toMatch(/logo needed/i);
      expect(cohorts!.rawText).not.toMatch(/content needed/i);
      // ...while still carrying what the page is actually about.
      expect(cohorts!.rawText).toMatch(/Bella Ease/);
    });

    it('excludes header and footer chrome from every entry', () => {
      // Chrome repeats on all 36 pages. Indexed, it would match everything and
      // therefore rank nothing.
      const marker = 'Skip to main';

      // First prove the marker is really in the built page, outside <main>.
      // Without this the test passes just as happily on a typo, which is the
      // failure mode that let the original gap survive.
      const html = readFileSync(path.join(distPath, 'cohorts', 'index.html'), 'utf8');
      const at = html.indexOf(marker);
      expect(at).toBeGreaterThan(-1);
      expect(at).toBeLessThan(html.search(/<main\b/));

      const leaked = index()
        .filter((e) => e.rawText.includes(marker))
        .map((e) => e.path);
      expect(leaked).toEqual([]);
    });
  });

  // -------------------------------------------------------------------
  //  Content-Security-Policy script hashes
  // -------------------------------------------------------------------
  //
  // netlify.toml allow-lists each inline script by SHA-256. Astro bundles
  // those scripts together with everything they import, so editing an
  // ordinary module — src/lib/submitForm.ts, say — silently changes the hash
  // of the SiteForm bundle that imports it.
  //
  // When that happens the browser refuses to run the script and the only
  // symptom is a console CSP error. The contact form and the Community
  // Spotlight form stop working entirely, on production, with the page still
  // rendering perfectly. Nothing else in the suite notices, because every
  // other test runs under `astro preview`, which serves no CSP header at all.

  const netlifyToml = path.join(distDir, '..', 'netlify.toml');

  /** Every inline <script> in the build, mapped hash -> the pages carrying it. */
  const inlineScriptHashes = (): Map<string, string[]> => {
    const found = new Map<string, string[]>();
    const rx = /<script(?: type="module")?>([\s\S]*?)<\/script>/g;

    const walk = (dir: string) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith('.html')) {
          const html = readFileSync(full, 'utf8');
          for (const m of html.matchAll(rx)) {
            const hash = `sha256-${createHash('sha256').update(m[1]!, 'utf8').digest('base64')}`;
            const pages = found.get(hash) ?? [];
            pages.push(path.relative(distPath, full));
            found.set(hash, pages);
          }
        }
      }
    };
    walk(distPath);
    return found;
  };

  /** The hashes netlify.toml's script-src currently permits. */
  const allowedHashes = (): Set<string> =>
    new Set(readFileSync(netlifyToml, 'utf8').match(/sha256-[A-Za-z0-9+/]+=*/g) ?? []);

  it.skipIf(!existsSync(netlifyToml))(
    'every inline script in the build is allow-listed in netlify.toml',
    () => {
      const allowed = allowedHashes();
      const stale: string[] = [];

      for (const [hash, pages] of inlineScriptHashes()) {
        if (!allowed.has(hash)) {
          stale.push(`${hash} — on ${pages.length} page(s), e.g. ${pages[0]}`);
        }
      }

      // If this fails: the hashes below are the correct new values. Replace the
      // stale one in all three script-src blocks of netlify.toml. The recipe in
      // that file's comment header prints them per-page.
      expect(stale).toEqual([]);
    },
  );

  it.skipIf(!existsSync(netlifyToml))('both form pages carry the same bundled script', () => {
    // One SHA covers /contact/ and /spotlight-submission/ because they share
    // SiteForm.astro and differ only in the field config passed as data-
    // attributes. If this splits into two hashes, netlify.toml needs both.
    const byHash = inlineScriptHashes();
    const formHash = [...byHash].find(([, pages]) =>
      pages.some((p) => p.startsWith('contact/')),
    );
    expect(formHash, 'no inline script found on /contact/').toBeTruthy();

    const shared = [...byHash].filter(([, pages]) =>
      pages.some((p) => p.startsWith('spotlight-submission/')),
    );
    expect(shared.map(([h]) => h)).toContain(formHash![0]);
  });

  it.skipIf(!existsSync(netlifyToml))('netlify.toml carries no hash the build no longer emits', () => {
    // A leftover hash is not a security hole so much as a sign the allow-list
    // has drifted — and drift is how the real one goes stale unnoticed.
    const built = new Set(inlineScriptHashes().keys());
    const orphaned = [...allowedHashes()].filter((h) => !built.has(h));
    expect(orphaned).toEqual([]);
  });

  // A page whose CMS slug changes keeps its old address working. Dr. Michelle
  // Martinez's biography moved from /biographies/biography/ to
  // /biographies/dr-michelle-martinez/ in the CMS on 2026-09-24; the old
  // address is in IDS's classification workbook and the September audit.
  // Checked here because `astro preview`, which the e2e suite runs, ignores
  // netlify.toml.
  it.skipIf(!existsSync(netlifyToml))('old addresses redirect, permanently, to pages that exist', () => {
    const toml = readFileSync(netlifyToml, 'utf8');
    const rules = [
      ...toml.matchAll(/\[\[redirects\]\]\s*\n\s*from\s*=\s*"([^"]+)"\s*\n\s*to\s*=\s*"([^"]+)"\s*\n\s*status\s*=\s*(\d+)/g),
    ].map((m) => ({ from: m[1], to: m[2], status: Number(m[3]) }));
    expect(rules).toContainEqual({
      from: '/biographies/biography/',
      to: '/biographies/dr-michelle-martinez/',
      status: 301,
    });
    for (const r of rules) {
      expect(existsSync(path.join(distPath, r.to!, "index.html")), `${r.from} -> ${r.to}`).toBe(true);
    }
  });

  it('no built page carries an inline event-handler attribute', () => {
    // script-src has no 'unsafe-inline', so an onclick="…" / onsubmit="…"
    // attribute is dead code on the deployed site: the browser refuses to run
    // it and logs a CSP error nobody reads. Under `astro preview`, which sends
    // no CSP, the very same attribute works perfectly — so the e2e suite is
    // blind to it. /search/ shipped with exactly this: its form's inline
    // onsubmit="event.preventDefault();" never ran in production, so pressing
    // Enter submitted the form as a GET to /search/? and wiped the results,
    // on the live site, while every test passed. Handlers belong in the
    // bundled scripts, which script-src 'self' covers.
    const rx = /<[a-z][^>]*\s(on[a-z]+)\s*=/gi;
    const offenders: string[] = [];

    const walk = (dir: string) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith('.html')) {
          const html = readFileSync(full, 'utf8');
          for (const m of html.matchAll(rx)) {
            offenders.push(`${path.relative(distPath, full)}: ${m[1]}=`);
          }
        }
      }
    };
    walk(distPath);
    expect(offenders).toEqual([]);
  });

  // Content-gap notices. Their whole job is to be seen before the content
  // they warn about, so "is it above X" is the behaviour worth pinning —
  // a notice that drifts below its roster still renders and still passes
  // every other check while being useless.
  //
  // They are scaffolding for i2i's reviewers, so they exist on the draft and
  // every other non-production build, and never on the live site
  // (lib/buildContext.ts). Each check below runs on the kind of build it is
  // about; the test-mode ones run on both, because a live form still wired to
  // the test inbox is the one thing a visitor must be told.
  describe('content-gap notices', () => {
    const liveBuild = process.env['CONTEXT'] === 'production';
    const cohortsHtml = () =>
      readFileSync(path.join(distPath, 'cohorts', 'index.html'), 'utf8');

    it.skipIf(liveBuild)('the page-level notice comes before the intro card', () => {
      const html = cohortsHtml();
      const notice = html.indexOf('needs additional content from i2i');
      const intro = html.indexOf('i2i community partners');
      expect(notice).toBeGreaterThan(-1);
      expect(intro).toBeGreaterThan(-1);
      expect(notice).toBeLessThan(intro);
    });

    it.skipIf(liveBuild)('the roster notice comes before the roster it doubts', () => {
      // Scoped to the Cohort III panel on purpose. Six organizations sit in
      // both Cohort II and Cohort III, so a document-wide indexOf finds the
      // Cohort II copy and compares against the wrong panel entirely.
      const panel = cohortsHtml().split('>Cohort III<')[1] ?? '';
      expect(panel).not.toBe('');
      const notice = panel.indexOf('needs confirming by i2i');
      const roster = panel.indexOf('A&amp;L Youth and Family Services');
      expect(notice).toBeGreaterThan(-1);
      expect(roster).toBeGreaterThan(-1);
      expect(notice).toBeLessThan(roster);
    });

    it.each(['contact', 'spotlight-submission'])(
      '/%s/ warns about test mode before the form, not after it',
      (route) => {
        const html = readFileSync(path.join(distPath, route, 'index.html'), 'utf8');
        const notice = html.indexOf('Test mode');
        const form = html.indexOf('<form');
        expect(notice).toBeGreaterThan(-1);
        expect(form).toBeGreaterThan(-1);
        expect(notice).toBeLessThan(form);
      },
    );

    // Whose job the item is has to survive rewording. A non-technical reader
    // does not separate "the site" from "the content in it", so a content gap
    // labelled as build work reads as the developer having left the job half
    // done — which is what "this section is not finished" used to say.
    it.skipIf(liveBuild)('content gaps are labelled as content, not as build work', () => {
      const html = cohortsHtml();
      const labels = [...html.matchAll(/class="cn__label[^"]*"[^>]*>([^<]*)</g)].map(
        (m) => m[1],
      );
      expect(labels.length).toBeGreaterThanOrEqual(2);
      for (const label of labels) {
        expect(label).toMatch(/content needed/i);
        expect(label).not.toMatch(/build/i);
      }
      expect(html).not.toMatch(/not finished/i);
    });

    it('test mode IS labelled as build work — it is the one item we owe', () => {
      const html = readFileSync(path.join(distPath, 'contact', 'index.html'), 'utf8');
      expect(html).toMatch(/class="cn__label[^"]*"[^>]*>Site build notice</);
    });

    // The staleness banner states an age. A typed one is wrong the day it is
    // written and wronger every day after — and the banner's own argument is
    // that search engines judge the site on freshness, so a provably wrong
    // number on the page is worse than no number. It counts CURRENT posts
    // only: an archived post is kept for the record, not news, so once every
    // post is archived the banner says there are none, rather than dating a
    // post the list shows as archived (September 24, 2026). Otherwise the age
    // is checked against the newest current post's own published date.
    it.skipIf(liveBuild)('the announcements staleness notice counts current posts, not archived ones', () => {
      const listing = readFileSync(path.join(distPath, 'announcements', 'index.html'), 'utf8');
      const notice = listing.match(/<aside class="cn[\s\S]*?<\/aside>/)?.[0] ?? '';
      expect(notice, 'the staleness notice is missing').toContain('needs new posts');

      const current = builtPages()
        .filter(({ route }) => /^\/announcements\/.+\//.test(route))
        .filter(({ html }) => !/class="archived-notice/.test(html));
      const archivedCards = (listing.match(/class="archived-card\b/g) ?? []).length;

      if (current.length === 0) {
        expect(notice).toContain('no current posts');
        expect(notice).not.toMatch(/newest announcement here is/);
        if (archivedCards) expect(notice).toMatch(/has been archived|have been archived/);
        return;
      }

      const claimed = notice.match(/newest announcement here is <strong[^>]*>(\d+) years? and (\d+) months? old/);
      expect(claimed, 'the staleness notice is missing its age').toBeTruthy();
      const dates = current
        .map(({ html }) => html.match(/"datePublished":"([^"]+)"/)?.[1])
        .filter(Boolean) as string[];
      expect(dates.length).toBeGreaterThan(0);
      const newest = Math.max(...dates.map((d) => new Date(d).getTime()));
      const months = Math.floor((Date.now() - newest) / (1000 * 60 * 60 * 24 * 30.44));
      expect({ years: Number(claimed![1]), months: Number(claimed![2]) }).toEqual({
        years: Math.floor(months / 12),
        months: months % 12,
      });
    });

    it.skipIf(liveBuild)('every notice is a named landmark', () => {
      const html = cohortsHtml();
      const asides = html.match(/<aside class="cn[^"]*"[^>]*>/g) ?? [];
      expect(asides.length).toBeGreaterThanOrEqual(2);
      for (const aside of asides) expect(aside).toMatch(/aria-labelledby="/);
    });

    it.skipIf(liveBuild)('notices are red, not brand orange', () => {
      // The point of these panels is that they do not look like the site, so
      // the alert token reaching the page is the thing worth pinning.
      const css = inlineCss(cohortsHtml());
      expect(css).toContain('--color-i2i-alert:');
      expect(css).toMatch(/\.cn__head\[[^\]]*\]\{[^}]*var\(--color-i2i-alert\)/);
    });
  });

  it.runIf(process.env['CONTEXT'] === 'production')(
    'the live site carries none of the draft scaffolding',
    () => {
      const pages = builtPages();
      const withNotice = pages
        .filter(({ html }) => /class="cn__label[^"]*"[^>]*>Content needed/.test(html))
        .map(({ route }) => route);
      expect(withNotice, 'content-gap notices on a production build').toEqual([]);

      const cohorts = readFileSync(path.join(distPath, 'cohorts', 'index.html'), 'utf8');
      expect(cohorts).not.toContain('Logo needed');
      // In markup, not the page's inline CSS, which still carries the rule.
      expect(cohorts).not.toMatch(/class="[^"]*\bco-org--gap\b/);
      expect(cohorts).not.toContain('needs additional content from i2i');
      expect(cohorts).not.toContain('needs confirming by i2i');

      const news = readFileSync(path.join(distPath, 'announcements', 'index.html'), 'utf8');
      expect(news).not.toContain('needs new posts');
    },
  );

  // role="menu" promises arrow-key navigation the dropdown never had, so
  // screen-reader users were told "menu" and reached for keys that did nothing.
  it('the header dropdown is a plain list of links, not an ARIA menu', () => {
    const html = readFileSync(path.join(distPath, 'index.html'), 'utf8');
    const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
    expect(header).toContain('class="nav-dropdown"');
    expect(header).not.toMatch(/role="(menu|menuitem|none)"/);
  });

  // Every photo gallery (tests/e2e/gallery.test.ts covers the keys): the
  // arrow keys, named in a one-line legend, and ONE Tab stop — the thumbnail
  // strip, with the large photo as its panel. Previous/Next buttons stay for
  // the mouse and screen readers, outside the Tab order, with a live
  // announcement. Checked on every built page that has a gallery, so a
  // spotlight or an announcement cannot quietly keep older markup.
  it('every photo gallery is one Tab stop, driven by the arrow keys its legend names', () => {
    const galleries = builtPages().filter(({ html }) => /class="media-slider[" ]/.test(html));
    expect(galleries.length).toBeGreaterThan(0);
    for (const { route, html } of galleries) {
      const tabs = html.match(/<button[^>]*role="tab"[^>]*>/g) ?? [];
      expect(tabs.length, `${route}: thumbnails as tabs`).toBeGreaterThan(0);
      expect(tabs.filter((t) => /tabindex="0"/.test(t)).length, `${route}: Tab stops in the strip`).toBe(1);
      expect(tabs.every((t) => !/aria-pressed/.test(t)), `${route}: no toggle-button semantics`).toBe(true);

      const panel = html.match(/<div[^>]*role="tabpanel"[^>]*>/)?.[0] ?? '';
      expect(panel, `${route}: the large photo is the panel`).not.toBe('');
      expect(panel, `${route}: the panel takes focus from the arrows, not from Tab`).toMatch(/tabindex="-1"/);
      const prev = html.match(/<button[^>]*data-step="-1"[^>]*>/)?.[0] ?? '';
      const next = html.match(/<button[^>]*data-step="1"[^>]*>/)?.[0] ?? '';
      expect(html, `${route}: a Previous photo button`).toMatch(/<button[^>]*data-step="-1"[^>]*>[\s\S]*?Previous photo/);
      expect(html, `${route}: a Next photo button`).toMatch(/<button[^>]*data-step="1"[^>]*>[\s\S]*?Next photo/);
      expect(prev, `${route}: Previous is not a Tab stop`).toMatch(/tabindex="-1"/);
      expect(next, `${route}: Next is not a Tab stop`).toMatch(/tabindex="-1"/);
      expect(html, `${route}: a polite announcement`).toMatch(/data-announce[^>]*aria-live="polite"|aria-live="polite"[^>]*data-announce/);

      const legend = html.match(/<p[^>]*class="media-slider-legend[^"]*"[^>]*>[\s\S]*?<\/p>/)?.[0] ?? '';
      expect(legend, `${route}: the legend names ←`).toMatch(/<kbd[^>]*>\s*<svg[^>]*role="img"[^>]*aria-label="Left arrow"/);
      expect(legend, `${route}: the legend names →`).toMatch(/<kbd[^>]*>\s*<svg[^>]*role="img"[^>]*aria-label="Right arrow"/);
      expect(legend, `${route}: the legend says nothing about Tab`).not.toMatch(/Tab|Enter/);
    }
  });

  // The archive (September 24, 2026): archived material is kept on /archive/
  // for reference, dated, and asked for by email. The archive itself is not
  // linked from anywhere, not in the sitemap, not indexed (the test above) and
  // not in site search. An archived entry's old address, and its card in a
  // list, say it is archived, since when, and to email cja.info@illinois.gov
  // with the page's address. IDS's workbook defines ARCHIVE as "moved to an
  // archive location and labeled with a dated 'archived content' banner".
  type Manifest = {
    archived: { kind: string; title: string; path: string; anchor: string }[];
    vacated: { title: string; path: string }[];
    unlisted: { title: string; path: string }[];
  };
  const manifest = (): Manifest =>
    JSON.parse(readFileSync(path.join(distPath, 'archive', 'manifest.json'), 'utf8')) as Manifest;
  const decode = (href: string) => decodeURIComponent(href.replace(/&amp;/g, '&'));

  it('nothing on the site links to /archive/', () => {
    const linking = builtPages()
      .filter(({ route }) => route !== '/archive/')
      .filter(({ html }) => /href="\/archive\//.test(html))
      .map(({ route }) => route);
    expect(linking).toEqual([]);
  });

  it('every archived address says it is archived, since when, and how to ask for it', () => {
    const { archived, vacated } = manifest();
    // The CMS has archived entries (the i2i Team Growth announcement and the
    // 2023 graduation, September 24, 2026); a build without any proves nothing.
    expect(archived.length).toBeGreaterThan(0);
    for (const row of [...archived, ...vacated]) {
      const html = readFileSync(path.join(distPath, row.path, 'index.html'), 'utf8');
      const notice = html.match(/<section class="archived-notice[\s\S]*?<\/section>/)?.[0] ?? '';
      const address = `${SITE}${row.path}`;
      expect(notice, `${row.path}: dated`).toMatch(/<time datetime="[^"]+"[^>]*>[A-Z][a-z]{2} \d{1,2}, \d{4}<\/time>/);
      expect(notice, `${row.path}: the address to quote`).toContain(address);
      const mailto = notice.match(/href="(mailto:cja\.info@illinois\.gov\?[^"]*)"/)?.[1] ?? '';
      expect(decode(mailto), `${row.path}: the email names the address`).toContain(address);
      expect(html, `${row.path}: noindex`).toMatch(/<meta name="robots" content="noindex/);
    }
    const archive = readFileSync(path.join(distPath, 'archive', 'index.html'), 'utf8');
    for (const row of archived) {
      const entry = archive.split(`id="${row.anchor}"`)[1]?.split('</article>')[0] ?? '';
      expect(entry, `/archive/#${row.anchor}`).toMatch(/Archived on <time datetime="[^"]+"[^>]*>/);
    }
  });

  it("an archived entry's card in a list says how to ask for it", () => {
    const { archived, vacated } = manifest();
    const LIST: Record<string, string> = {
      announcement: '/announcements/',
      spotlight: '/spotlights/',
      graduation: '/graduations/',
      biography: '/biographies/',
    };
    for (const row of archived) {
      const list = LIST[row.kind];
      if (!list || vacated.some((v) => v.path === list)) continue;
      const html = readFileSync(path.join(distPath, list, 'index.html'), 'utf8');
      const cards = html.match(/<div class="archived-card[\s\S]*?<\/div>\s*<\/div>|<div class="archived-card[\s\S]*?(?=<div class="archived-card|<\/main>)/g) ?? [];
      const card = cards.find((c) => c.includes(row.title)) ?? '';
      expect(card, `${list}: a card for ${row.title}`).not.toBe('');
      const mailto = card.match(/href="(mailto:cja\.info@illinois\.gov\?[^"]*)"/)?.[1] ?? '';
      expect(decode(mailto), `${list}: the card's email names the address`).toContain(`${SITE}${row.path}`);
    }
  });

  it('site search leaves out the archive and everything in it', () => {
    const { archived, vacated } = manifest();
    const gone = new Set([...archived, ...vacated].map((r) => r.path));
    const index = JSON.parse(readFileSync(path.join(distPath, 'searchIndex.json'), 'utf8')) as {
      path: string;
      title: string;
    }[];
    const found = index.filter(
      (e) => e.path.startsWith('/archive/') || gone.has(e.path) || /\(archived\)$/.test(e.title),
    );
    expect(found.map((e) => e.path)).toEqual([]);
  });

  it('when a whole list is archived, the menu and Resources stop pointing at it', () => {
    const { vacated } = manifest();
    const home = readFileSync(path.join(distPath, 'index.html'), 'utf8');
    const header = home.match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
    const resources = readFileSync(path.join(distPath, 'resources', 'index.html'), 'utf8');
    const { archived } = manifest();
    for (const v of vacated) {
      expect(header.includes(`href="${v.path}"`), `menu links to ${v.path}`).toBe(false);
      expect(resources.includes(`href="${v.path}"`), `Resources links to ${v.path}`).toBe(false);
    }
    for (const a of archived) {
      expect(resources.includes(`href="${a.path}"`), `Resources links to ${a.path}`).toBe(false);
    }
  });

  // Announcements keeps its address for new posts, but with no current post it
  // has nothing to show, so it is taken out of view (September 25, 2026, once
  // its one post, from December 2023, was archived). The page still opens, as
  // it was; it is noindex, out of the sitemap and site search, and nothing
  // links to it. It comes back by itself at the first build after a post is
  // published.
  it('a list with no current entry still opens, but nothing points at it', () => {
    const { unlisted } = manifest();
    const current = builtPages()
      .filter(({ route }) => /^\/announcements\/.+\//.test(route))
      .filter(({ html }) => !/class="archived-notice/.test(html));
    expect(
      unlisted.some((u) => u.path === '/announcements/'),
      'Announcements is unlisted exactly when it has no current post',
    ).toBe(current.length === 0);

    const xml = readFileSync(path.join(distPath, 'sitemap-0.xml'), 'utf8');
    const index = JSON.parse(readFileSync(path.join(distPath, 'searchIndex.json'), 'utf8')) as {
      path: string;
    }[];
    for (const u of unlisted) {
      const html = readFileSync(path.join(distPath, u.path, 'index.html'), 'utf8');
      expect(html, `${u.path}: still built`).toMatch(/<h1\b/);
      expect(html, `${u.path}: noindex`).toMatch(/<meta name="robots" content="noindex/);
      expect(xml, `${u.path}: in the sitemap`).not.toContain(`<loc>${SITE}${u.path}</loc>`);
      expect(index.map((e) => e.path), `${u.path}: in site search`).not.toContain(u.path);
      const linking = builtPages()
        .filter(({ route }) => route !== u.path)
        .filter(({ html: page }) => page.includes(`href="${u.path}"`))
        .map(({ route }) => route);
      expect(linking, `pages linking to ${u.path}`).toEqual([]);
    }
  });

  it('CSS bundle stays under the regression cap (<80 KB)', () => {
    // Baseline ≈ 50 KB Tailwind output. v0.2.0 self-hosted Roboto via
    // @fontsource/roboto (weights 400/700/900) which adds ~10 KB of
    // unicode-range @font-face rules to the bundle, taking the working
    // size to ~58 KB. Cap is 80 KB so a real regression (e.g. a forgotten
    // Tailwind v3 -> v4 migration, an accidental new font weight) still
    // trips the alarm.
    //
    // This measures the heaviest single page. astro.config.ts sets
    // inlineStylesheets: 'always', so CSS ships inside each page's <head>
    // and dist/_astro/ holds no .css at all. Reading that directory — which
    // this test did until it was caught — summed zero bytes and cleared the
    // cap for free, on every run, for free. Hence the non-empty assertion:
    // a measurement of nothing must fail, not pass.
    const external = existsSync(path.join(distPath, '_astro'))
      ? readdirSync(path.join(distPath, '_astro'))
          .filter((f) => f.endsWith('.css'))
          .reduce((sum, f) => sum + statSync(path.join(distPath, '_astro', f)).size, 0)
      : 0;

    const heaviestInline = builtPages().reduce(
      (max, { html }) => Math.max(max, inlineCss(html).length),
      0,
    );

    expect(external + heaviestInline).toBeGreaterThan(10_000);
    expect(external + heaviestInline).toBeLessThan(80_000);
  });
});
