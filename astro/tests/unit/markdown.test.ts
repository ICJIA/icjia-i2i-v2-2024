// Unit tests for src/lib/markdown.ts.
//
// renderMarkdown is async: CMS images are optimized at build time by Sharp,
// which has to fetch each remote file. `astro:assets` is stubbed via an alias
// in vitest.config.ts — see tests/stubs/astro-assets.ts.

import { describe, it, expect } from 'vitest';
import { renderMarkdown } from '~/lib/markdown';

describe('renderMarkdown', () => {
  it('renders basic markdown to HTML', async () => {
    const html = await renderMarkdown('# Hello\n\nworld');
    expect(html).toContain('<h1');
    expect(html).toContain('Hello');
    expect(html).toContain('<p>world</p>');
  });

  it('adds anchor links to h2/h3 headings', async () => {
    const html = await renderMarkdown('## My Heading\n\nbody');
    expect(html).toMatch(/id="my-heading"/);
  });

  it('strips ::image-single MDC and emits a <figure>', async () => {
    const md = `intro

::image-single
---
url: "https://example.com/foo.jpg"
alt: "An example"
caption: "A caption"
width: 600
---
::

outro`;
    const html = await renderMarkdown(md);
    expect(html).toContain('<figure');
    expect(html).toContain('src="https://example.com/foo.jpg"');
    expect(html).toContain('alt="An example"');
    expect(html).toContain('A caption');
    expect(html).toContain('width="600"');
    // Outer text is still rendered as paragraphs
    expect(html).toContain('intro');
    expect(html).toContain('outro');
    // No raw MDC syntax left over
    expect(html).not.toContain('::image-single');
    expect(html).not.toContain('::');
  });

  it('returns empty string for null/undefined/empty', async () => {
    expect(await renderMarkdown(null)).toBe('');
    expect(await renderMarkdown(undefined)).toBe('');
    expect(await renderMarkdown('')).toBe('');
  });

  it('renders links from markdown', async () => {
    const html = await renderMarkdown('[i2i](https://i2i.illinois.gov/)');
    expect(html).toContain('href="https://i2i.illinois.gov/"');
  });
});
