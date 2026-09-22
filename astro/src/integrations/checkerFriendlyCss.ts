// Post-build: give every `@property` rule its own <style> element.
//
// Tailwind 4 registers its `--tw-*` custom properties with `@property` rules
// inside the one bundled stylesheet. Browsers are indifferent to which
// <style> element a registration sits in. Siteimprove's accessibility engine
// (Alfa — behind the Siteimprove browser extension and platform) is not: a
// style block that contains even one `@property` rule is rejected whole, and
// every rule in it is ignored. On this site that hid, among other things, the
// rule that makes the footer links white, so Siteimprove measured them as the
// browser's default link blue on navy — 1.51:1 — while every browser shows
// 14:1. Found by bisecting the sheet with Alfa 0.119 on 2026-09-22
// (astro/reports/audit-2026-09-22/alfa/); a separate block for the
// registrations was verified there to make the same engine read every other
// rule and report the real colours.
//
// Nothing changes for browsers: the remaining rules keep their order, and a
// `@property` registration has no cascade position. External .css files (none
// today — Astro inlines this site's styles) get the rules moved to the end,
// the best that can be done without a second file.
import type { AstroIntegration } from 'astro';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const AT_PROPERTY = /@property\s+--[\w-]+\s*\{[^{}]*\}/g;

/** The stylesheet without its @property rules, and those rules on their own. */
export function splitAtProperty(css: string): { rest: string; props: string } {
  const rules = css.match(AT_PROPERTY);
  if (!rules) return { rest: css, props: '' };
  return { rest: css.replace(AT_PROPERTY, ''), props: rules.join('') };
}

/** Inline <style> blocks: the @property rules go into a second block right after. */
export function separateAtPropertyBlocks(html: string): string {
  return html.replace(/<style([^>]*)>([\s\S]*?)<\/style>/g, (whole, attrs: string, body: string) => {
    const { rest, props } = splitAtProperty(body);
    if (!props) return whole;
    return `<style${attrs}>${rest}</style><style${attrs}>${props}</style>`;
  });
}

function walk(dir: string, out: string[]): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(html|css)$/.test(entry.name)) out.push(full);
  }
  return out;
}

export default function checkerFriendlyCss(): AstroIntegration {
  return {
    name: 'checker-friendly-css',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        let changed = 0;
        for (const file of walk(fileURLToPath(dir), [])) {
          const before = readFileSync(file, 'utf8');
          const after = file.endsWith('.css')
            ? (() => { const { rest, props } = splitAtProperty(before); return rest + props; })()
            : separateAtPropertyBlocks(before);
          if (after !== before) { changed++; writeFileSync(file, after); }
        }
        logger.info(`@property rules given their own style block in ${changed} file(s)`);
      },
    },
  };
}
