// Markdown renderer for Strapi `body` fields.
//
// The Nuxt site uses @nuxt/content with MDC syntax (markdown + ::component
// blocks). Astro's content collections don't process MDC, so we run
// markdown-it ourselves and replace the most common ::image-single block
// with plain HTML <figure>.

import MarkdownIt from 'markdown-it';
import anchor from 'markdown-it-anchor';
import sanitizeHtml from 'sanitize-html';
import { getCmsImage, isCmsUrl } from './cmsImage';
import { mediaAltForUrl, mediaCaptionForUrl } from './mediaAlt';
import { SHOW_CAPTIONS } from './captions';
import type { CmsImageAttrs, CmsImageOptions } from './cmsImage';

const md: MarkdownIt = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
}).use(anchor, {
  level: [2, 3],
  permalink: anchor.permalink.headerLink({ safariReaderFix: true }),
});

// Strapi content is semi-trusted: anyone with CMS access — or a compromised
// CMS — controls the body, and `html: true` above lets authored HTML render.
// So the final HTML is sanitized before it reaches the four `set:html` detail
// pages. The hash-locked CSP in netlify.toml already blocks script execution;
// this is the second, independent layer, so a stored payload is defeated even
// if the CSP is ever loosened.
//
// The allowlist is exactly what this pipeline legitimately emits — markdown-it
// output, the anchor plugin's heading links, and the <figure>/<img> that
// stripMDC + rewriteImages build (srcset, sizes, the CLS aspect-ratio style,
// intrinsic width/height, lazy/async). Anything outside it — <script>,
// <iframe>, on* handlers, javascript: URLs — is dropped.
const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    'p', 'br', 'hr', 'blockquote', 'pre', 'code', 'span', 'small', 'div',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'ul', 'ol', 'li', 'dl', 'dt', 'dd',
    'strong', 'em', 'b', 'i', 'u', 's', 'del', 'ins', 'sub', 'sup', 'mark', 'abbr',
    'a', 'img', 'figure', 'figcaption',
    'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'caption', 'colgroup', 'col',
  ],
  allowedAttributes: {
    '*': ['id', 'class'],
    a: ['href', 'name', 'rel', 'target', 'aria-label', 'aria-hidden'],
    img: ['src', 'srcset', 'sizes', 'alt', 'width', 'height', 'loading', 'decoding', 'style'],
    figcaption: ['aria-hidden'],
    th: ['scope', 'colspan', 'rowspan', 'align', 'style'],
    td: ['colspan', 'rowspan', 'align', 'style'],
  },
  // http/https/mailto only — this is what drops javascript: and data: URLs.
  allowedSchemes: ['http', 'https', 'mailto'],
  allowProtocolRelative: false,
  // Only the layout properties the build actually injects survive; every other
  // declaration is dropped, so an injected style="" cannot carry a payload.
  allowedStyles: {
    '*': {
      'aspect-ratio': [/^[\d\s./]+$/],
      'max-width': [/^[\d.]+(?:px|%|rem|em)$/],
      'height': [/^(?:auto|[\d.]+(?:px|%|rem|em))$/],
      'width': [/^(?:auto|[\d.]+(?:px|%|rem|em))$/],
      'text-align': [/^(?:left|right|center|justify)$/],
    },
  },
};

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
const MDC_IMAGE_RX = /::image-single\s*\n---\s*\n([\s\S]*?)\n---\s*\n::/g;

function parseMdcProps(yaml: string): Record<string, string> {
  const props: Record<string, string> = {};
  for (const line of yaml.split('\n')) {
    const m = /^\s*([a-zA-Z]+)\s*:\s*"?([^"]*?)"?\s*$/.exec(line);
    if (m && m[1]) props[m[1]] = m[2] || '';
  }
  return props;
}

/**
 * Optimize a batch of CMS URLs concurrently and return them keyed by URL.
 *
 * Two passes are needed because optimization is async (Sharp downloads and
 * inspects each remote file) while String.replace callbacks are synchronous:
 * collect every URL first, resolve them together, then substitute. Resolving
 * as a batch also means N images cost one round of concurrency rather than N
 * sequential downloads.
 */
async function resolveCmsImages(
  urls: Iterable<string>,
  opts: CmsImageOptions,
): Promise<Map<string, CmsImageAttrs>> {
  const unique = [...new Set([...urls].filter(Boolean))];
  const results = await Promise.all(
    unique.map(async (url) => [url, await getCmsImage(url, opts)] as const),
  );
  return new Map(results);
}

/**
 * Media-library alt text for a batch of CMS URLs, keyed by URL. Only files
 * that have alternative text appear in the map, so a plain `.get()` doubles as
 * the "does the library know better?" test.
 */
/** Media-library captions for a batch of CMS URLs, keyed by URL (files with one). */
async function resolveCmsCaptions(urls: Iterable<string>): Promise<Map<string, string>> {
  const unique = [...new Set([...urls].filter((u) => u && isCmsUrl(u)))];
  const entries = await Promise.all(
    unique.map(async (url) => [url, await mediaCaptionForUrl(url)] as const),
  );
  return new Map(entries.filter((e): e is readonly [string, string] => Boolean(e[1])));
}

/** The visible caption for a picture in a body: editor's caption, else the alt. */
function captionMarkup(caption: string, alt: string): string {
  if (!SHOW_CAPTIONS) return '';
  const hidden = caption === alt ? ' aria-hidden="true"' : '';
  return `<figcaption class="cms-figure__caption"${hidden}>${caption.replace(/</g, '&lt;')}</figcaption>`;
}

async function resolveCmsAlts(urls: Iterable<string>): Promise<Map<string, string>> {
  const unique = [...new Set([...urls].filter((u) => u && isCmsUrl(u)))];
  const entries = await Promise.all(
    unique.map(async (url) => [url, await mediaAltForUrl(url)] as const),
  );
  return new Map(entries.filter((e): e is readonly [string, string] => Boolean(e[1])));
}

const MDC_IMAGE_OPTS: CmsImageOptions = {
  widths: [640, 960, 1280],
  sizes: '(min-width: 768px) 50vw, 100vw',
};

async function stripMDC(body: string): Promise<string> {
  // Pass 1 — collect every CMS URL in the body.
  const urls: string[] = [];
  for (const match of body.matchAll(MDC_IMAGE_RX)) {
    const url = parseMdcProps(match[1] ?? '')['url'];
    if (url && isCmsUrl(url)) urls.push(url);
  }
  const optimized = await resolveCmsImages(urls, MDC_IMAGE_OPTS);
  const libraryAlts = await resolveCmsAlts(urls);
  const libraryCaptions = await resolveCmsCaptions(urls);

  // Pass 2 — substitute synchronously from the resolved map.
  return body.replace(MDC_IMAGE_RX, (_match, yaml) => {
    const props = parseMdcProps((yaml as string) ?? '');
    const url = props['url'] || '';
    // The media library's alt text wins over the one typed into the shortcode:
    // it is written once, per file, and reviewed in one place.
    const altText = libraryAlts.get(url) || props['alt'] || '';
    const alt = altText.replace(/"/g, '&quot;');
    // Every picture shows a caption: the shortcode's own, else the library's,
    // else the alt text (hidden from assistive technology in that last case —
    // the alt already carries it).
    const caption = props['caption'] || libraryCaptions.get(url) || altText;

    const img = optimized.get(url);
    const srcAttr = img?.src || url;
    const srcsetAttr = img?.srcset
      ? ` srcset="${img.srcset}" sizes="${img.sizes}"`
      : '';

    // Prefer the author's explicit dimensions; fall back to the intrinsic
    // size Sharp read off the source, which reserves the correct box.
    const w = props['width'] || (img?.width != null ? String(img.width) : '');
    const h = props['height'] || (img?.height != null ? String(img.height) : '');
    const widthAttr = w ? ` width="${w}"` : '';
    const heightAttr = h ? ` height="${h}"` : '';

    return `<figure class="cms-figure cms-figure--center my-8">
  <img src="${srcAttr}"${srcsetAttr} alt="${alt}"${widthAttr}${heightAttr} loading="lazy" decoding="async" class="rounded-xl" />
  ${caption ? captionMarkup(caption, altText) : ''}
</figure>`;
  });
}

// Post-process markdown-rendered HTML: find raw <img> tags whose src points
// at the Strapi CMS and rewrite them to the build-time-optimized WebP under
// /_astro/ (adding srcset + sizes for proper responsive variants). Also adds
// lazy/async on any img missing them — CMS authors don't always include those.
//
// Markdown-it's image rule only fires for ![]() syntax; bodies authored as
// raw HTML (which CMSes often produce) need this post-pass to opt-in.
const IMG_RX = /<img\b([^>]*?)\s*\/?\s*>/gi;
const SRC_ATTR_RX = /\bsrc=("|')([^"']+)\1/i;

const BODY_IMAGE_OPTS: CmsImageOptions = {
  widths: [640, 960, 1280, 1920],
  sizes: '(min-width: 768px) 50vw, 100vw',
};

async function rewriteImages(html: string): Promise<string> {
  // Pass 1 — collect (see resolveCmsImages for why this is split in two).
  const urls: string[] = [];
  for (const match of html.matchAll(IMG_RX)) {
    const src = (match[1] ?? '').match(SRC_ATTR_RX)?.[2];
    if (src && isCmsUrl(src)) urls.push(src);
  }
  const optimized = await resolveCmsImages(urls, BODY_IMAGE_OPTS);
  const libraryAlts = await resolveCmsAlts(urls);
  const libraryCaptions = await resolveCmsCaptions(urls);

  // Pass 2 — substitute synchronously.
  const rewritten = html.replace(IMG_RX, (_, attrs: string) => {
    let out = attrs;

    const srcMatch = out.match(SRC_ATTR_RX);
    if (srcMatch && isCmsUrl(srcMatch[2] ?? '')) {
      // Media-library alt text replaces whatever the author's HTML carried.
      const libraryAlt = libraryAlts.get(srcMatch[2] ?? '');
      if (libraryAlt) {
        const escaped = libraryAlt.replace(/"/g, '&quot;');
        out = /\balt\s*=\s*("|')[^"']*\1/i.test(out)
          ? out.replace(/\balt\s*=\s*("|')[^"']*\1/i, `alt="${escaped}"`)
          : `${out} alt="${escaped}"`;
      }
      const img = optimized.get(srcMatch[2] ?? '');
      if (img?.src && img.src !== srcMatch[2]) {
        out = out.replace(SRC_ATTR_RX, `src="${img.src}"`);
      }
      if (img?.srcset && !/\bsrcset=/i.test(out)) {
        out += ` srcset="${img.srcset}" sizes="${img.sizes}"`;
      }
      // Sharp knows the real dimensions, so prefer a correct reservation over
      // the 3:2 guess applied further down.
      if (img?.width != null && img.height != null
          && !/\bwidth\s*=/i.test(out) && !/\bheight\s*=/i.test(out)) {
        out += ` width="${img.width}" height="${img.height}"`;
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
  // A picture standing alone in a paragraph becomes a captioned figure: the
  // library's caption if one is written, else the picture's alt text (hidden
  // from assistive technology in that case — the alt already carries it).
  return rewritten.replace(/<p>\s*(<img\b[^>]*>)\s*<\/p>/gi, (whole, img: string) => {
    const alt = (img.match(/\balt\s*=\s*"([^"]*)"/i)?.[1] ?? '').replace(/&quot;/g, '"');
    const src = img.match(SRC_ATTR_RX)?.[2] ?? '';
    const caption = libraryCaptions.get(src) || alt;
    if (!caption || !SHOW_CAPTIONS) return whole;
    return `<figure class="cms-figure cms-figure--center my-8">${img}${captionMarkup(caption, alt)}</figure>`;
  });
}

/**
 * Async because CMS images are now optimized at build time by Sharp, which
 * has to fetch each remote file. Callers use top-level await in Astro
 * frontmatter: `const bodyHTML = await renderMarkdown(data.body);`
 */
export async function renderMarkdown(
  body: string | null | undefined,
): Promise<string> {
  if (!body) return '';
  const stripped = await stripMDC(body);
  const rendered = md.render(stripped);
  const withImages = await rewriteImages(rendered);
  // Sanitize last, so the allowlist sees the final HTML — including the
  // optimized <img> attributes rewriteImages injects.
  return sanitizeHtml(withImages, SANITIZE_OPTIONS);
}
