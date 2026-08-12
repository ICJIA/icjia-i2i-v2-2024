// Fills in searchIndex.json's `rawText` from the pages Astro actually emitted.
//
// THE PROBLEM THIS SOLVES. searchIndex.json.ts can only index what it can read,
// and for a hand-coded .astro page that is nothing: the CMS collections carry a
// `rawText` field from Strapi, but the eleven entries in manualPages.ts were
// shipped with `rawText: ''` and a few hand-typed keywords. So site search
// covered the CMS pages' body copy and none of the hand-built pages' —
// searching "Delrice" missed her quotation on /program-overview/, and all 43
// cohort organizations on /cohorts/ were unfindable by name.
//
// Hand-typing more keywords is what produced the gap in the first place, and it
// silently rots every time anyone edits a page. This reads the built HTML
// instead, so a page's own words are what makes it findable, permanently and
// with nothing to maintain.
//
// WHY A BUILD HOOK. searchIndex.json.ts runs *during* rendering and cannot read
// the pages it would need — they may not exist yet. astro:build:done runs after
// every route is on disk, so the text is simply there to be read.
import type { AstroIntegration } from 'astro';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

interface SearchEntry {
  path: string;
  rawText: string;
  [key: string]: unknown;
}

/**
 * Visible text of a built page: the contents of <main>, minus the parts a
 * reader never sees and the parts that are not content.
 */
export function extractPageText(html: string): string {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  // No <main> means an unusual page (404 has one, but be defensive rather than
  // silently indexing a whole document including nav and footer).
  if (!main) return '';

  return (
    main
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      // Build scaffolding, marked at the source with data-search-skip. Without
      // this, every "content needed" panel makes its page a hit for "content"
      // and "notice", and /cohorts/ carries 34 copies of "Logo needed" — enough
      // repetition to distort what Fuse thinks that page is about. All of it is
      // meant to disappear as content arrives, so none of it should be what
      // makes a page findable.
      //
      // The backreference below does not handle an element of the same tag
      // nested inside a skipped one. Neither current use site nests, and the
      // alternative is a real HTML parser in the build for two elements.
      .replace(/<([a-z]+)\b[^>]*\sdata-search-skip\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
      // Alt text is content the reader can see the effect of, and it carries
      // organization names on pages that are mostly logos.
      .replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/gi, ' $1 ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&rsquo;|&#8217;/g, "'")
      .replace(/&ldquo;|&rdquo;|&#8220;|&#8221;/g, '"')
      .replace(/&mdash;|&#8212;/g, '—')
      .replace(/&ndash;|&#8211;/g, '–')
      .replace(/&[a-z]+;|&#\d+;/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

export default function searchFullText(): AstroIntegration {
  return {
    name: 'i2i-search-full-text',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const indexPath = path.join(dir.pathname, 'searchIndex.json');

        let entries: SearchEntry[];
        try {
          entries = JSON.parse(await readFile(indexPath, 'utf8')) as SearchEntry[];
        } catch {
          // Loud, not silent. A missing index means site search ships broken,
          // and the whole point of this file is that a quiet nothing is how
          // the original gap survived.
          logger.error('searchIndex.json not found — site search will be empty');
          return;
        }

        let filled = 0;
        const missing: string[] = [];

        for (const entry of entries) {
          if (entry.rawText?.trim()) continue;

          const rel = entry.path.replace(/^\/|\/$/g, '');
          const file = path.join(dir.pathname, rel, 'index.html');

          let html: string;
          try {
            html = await readFile(file, 'utf8');
          } catch {
            missing.push(entry.path);
            continue;
          }

          const text = extractPageText(html);
          if (text) {
            entry.rawText = text;
            filled++;
          } else {
            missing.push(entry.path);
          }
        }

        await writeFile(indexPath, JSON.stringify(entries), 'utf8');
        logger.info(`full text added to ${filled} search entries`);

        // Not fatal — a page can legitimately have no body text — but it must
        // be visible, because "search quietly stopped covering that page" is
        // exactly the failure being fixed here.
        if (missing.length) {
          logger.warn(`no body text found for: ${missing.join(', ')}`);
        }
      },
    },
  };
}
