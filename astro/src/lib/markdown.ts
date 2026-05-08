// Markdown renderer for Strapi `body` fields.
//
// The Nuxt site uses @nuxt/content with MDC syntax (markdown + ::component
// blocks). Astro's content collections don't process MDC, so we run
// markdown-it ourselves and replace the most common ::image-single block
// with plain HTML <figure>.

import MarkdownIt from 'markdown-it';
import anchor from 'markdown-it-anchor';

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

      return `<figure class="my-8 text-center">
  <img src="${url}" alt="${alt}"${widthAttr}${heightAttr} loading="lazy" decoding="async" class="mx-auto rounded-xl" />
  ${caption ? `<figcaption class="mt-2 text-xs font-black">${caption}</figcaption>` : ''}
</figure>`;
    },
  );
}

export function renderMarkdown(body: string | null | undefined): string {
  if (!body) return '';
  const stripped = stripMDC(body);
  return md.render(stripped);
}
