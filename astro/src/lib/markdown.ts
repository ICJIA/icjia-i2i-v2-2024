// Markdown renderer for Strapi `body` fields.
//
// The Nuxt site uses @nuxt/content with MDC syntax (markdown + ::component
// blocks). Astro's content collections don't process MDC, so we run
// markdown-it ourselves and replace the most common ::image-single block
// with plain HTML <figure>.

import MarkdownIt from 'markdown-it';
import anchor from 'markdown-it-anchor';
import { getCmsImage, isCmsUrl } from './cmsImage';

const md: MarkdownIt = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
}).use(anchor, {
  level: [2, 3],
  permalink: anchor.permalink.headerLink({ safariReaderFix: true }),
});

/**
 * Strip the @nuxt/content MDC `::image-single` block and emit plain HTML.
 *
 * Source format:
 *   ::image-single
 *   ---
 *   url: "https://i2i.icjia-api.cloud/uploads/foo.jpg"
 *   alt: "Caption"
 *   caption: "The i2i Team"
 *   width: 600
 *   ---
 *   ::
 */
function stripMDC(body: string): string {
  return body.replace(
    /::image-single\s*\n---\s*\n([\s\S]*?)\n---\s*\n::/g,
    (_match, yaml) => {
      const props: Record<string, string> = {};
      for (const line of (yaml as string).split('\n')) {
        const m = /^\s*([a-zA-Z]+)\s*:\s*"?([^"]*?)"?\s*$/.exec(line);
        if (m && m[1]) props[m[1]] = m[2] || '';
      }
      const url = props['url'] || '';
      const alt = (props['alt'] || '').replace(/"/g, '&quot;');
      const caption = props['caption'] || '';
      const widthAttr = props['width'] ? ` width="${props['width']}"` : '';
      const heightAttr = props['height'] ? ` height="${props['height']}"` : '';

      // Route Strapi URLs through Netlify Image CDN; pass other URLs as-is.
      const cdn = getCmsImage(url, {
        widths: [640, 960, 1280],
        sizes: '(min-width: 768px) 50vw, 100vw',
      });
      const srcAttr = cdn.src || url;
      const srcsetAttr = cdn.srcset ? ` srcset="${cdn.srcset}" sizes="${cdn.sizes}"` : '';

      return `<figure class="my-8 text-center">
  <img src="${srcAttr}"${srcsetAttr} alt="${alt}"${widthAttr}${heightAttr} loading="lazy" decoding="async" class="mx-auto rounded-xl" />
  ${caption ? `<figcaption class="mt-2 text-xs font-black">${caption}</figcaption>` : ''}
</figure>`;
    },
  );
}

// Post-process markdown-rendered HTML: find raw <img> tags whose src points
// at the Strapi CMS and rewrite them to use the Netlify Image CDN (adding
// srcset + sizes for proper responsive variants). Also adds lazy/async on
// any img missing them — CMS authors don't always include those attrs.
//
// Markdown-it's image rule only fires for ![]() syntax; bodies authored as
// raw HTML (which CMSes often produce) need this post-pass to opt-in.
const IMG_RX = /<img\b([^>]*?)\s*\/?\s*>/gi;
const SRC_ATTR_RX = /\bsrc=("|')([^"']+)\1/i;

function rewriteImages(html: string): string {
  return html.replace(IMG_RX, (_, attrs: string) => {
    let out = attrs;

    const srcMatch = out.match(SRC_ATTR_RX);
    if (srcMatch && isCmsUrl(srcMatch[2])) {
      const cdn = getCmsImage(srcMatch[2], {
        widths: [640, 960, 1280, 1920],
        sizes: '(min-width: 768px) 50vw, 100vw',
      });
      if (cdn.src && cdn.src !== srcMatch[2]) {
        out = out.replace(SRC_ATTR_RX, `src="${cdn.src}"`);
      }
      if (cdn.srcset && !/\bsrcset=/i.test(out)) {
        out += ` srcset="${cdn.srcset}" sizes="${cdn.sizes}"`;
      }
    }

    // CLS guard: CMS authors rarely include width/height on body <img>
    // tags. Combined with loading="lazy" (added below), that produced a
    // CLS spike of 0.29 on /announcements/i2i-team-growth/ when the
    // late-arriving image pushed everything below it. If the img has
    // no explicit dimensions AND no inline aspect-ratio, inject a
    // sensible 3:2 default plus the standard responsive-image CSS so
    // the browser reserves SOME box before the bytes arrive. The
    // aspect-ratio is a guess (most CMS body images are landscape-ish);
    // if it's wrong the image still fits within the reserved box —
    // the worst case is a few pixels of whitespace, not a full reflow.
    const hasW = /\bwidth\s*=/i.test(out);
    const hasH = /\bheight\s*=/i.test(out);
    const hasAR = /aspect-ratio\s*:/i.test(out);
    if (!hasW && !hasH && !hasAR) {
      const FALLBACK = 'aspect-ratio: 3 / 2; max-width: 100%; height: auto;';
      const styleMatch = out.match(/\bstyle=("|')([^"']*)\1/i);
      if (styleMatch) {
        const merged = `${styleMatch[2].trim().replace(/;?$/, ';')} ${FALLBACK}`.trim();
        out = out.replace(/\bstyle=("|')[^"']*\1/i, `style="${merged}"`);
      } else {
        out += ` style="${FALLBACK}"`;
      }
    }

    if (!/\bloading\s*=/i.test(out)) out += ' loading="lazy"';
    if (!/\bdecoding\s*=/i.test(out)) out += ' decoding="async"';
    return `<img${out}>`;
  });
}

export function renderMarkdown(body: string | null | undefined): string {
  if (!body) return '';
  const stripped = stripMDC(body);
  const rendered = md.render(stripped);
  return rewriteImages(rendered);
}
