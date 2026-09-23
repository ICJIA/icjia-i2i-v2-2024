// Unit tests for src/lib/markdown.ts.
//
// renderMarkdown is async: CMS images are optimized at build time by Sharp,
// which has to fetch each remote file. `astro:assets` is stubbed via an alias
// in vitest.config.ts — see tests/stubs/astro-assets.ts.

import { describe, it, expect } from 'vitest';
import { renderMarkdown } from '~/lib/markdown';
import { SHOW_CAPTIONS } from '~/lib/captions';

// The visible caption obeys the site-wide switch (src/lib/captions.ts): shown
// when it is on, absent — with the alt text untouched — when it is off.
const expectCaption = (html: string, text: string) => {
  if (SHOW_CAPTIONS) expect(html).toContain(text);
  else {
    expect(html).not.toContain('<figcaption');
    expect(html).not.toContain(text);
  }
};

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
    expectCaption(html, 'A caption');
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

// Strapi content is semi-trusted: anyone with CMS access, or a compromised CMS,
// controls the body. markdown-it runs with html:true so authored HTML renders,
// which means renderMarkdown's output must be sanitized before it reaches the
// four `set:html` detail pages. The hash-locked CSP already blocks script
// execution; this is the second, independent layer so defense does not rest on
// the CSP alone.
describe('renderMarkdown — sanitization', () => {
  it('strips a <script> tag from CMS HTML', async () => {
    const html = await renderMarkdown('Before\n\n<script>alert(1)</script>\n\nAfter');
    expect(html).not.toContain('<script');
    expect(html).not.toContain('alert(1)');
    // Legitimate surrounding copy survives.
    expect(html).toContain('Before');
    expect(html).toContain('After');
  });

  it('strips inline event handlers like onerror', async () => {
    const html = await renderMarkdown('<img src="x" onerror="alert(1)">');
    expect(html).not.toMatch(/onerror/i);
    expect(html).not.toContain('alert(1)');
  });

  it('drops a javascript: URL in a link', async () => {
    const html = await renderMarkdown('<a href="javascript:alert(1)">click</a>');
    expect(html).not.toMatch(/javascript:/i);
    // The link text is kept even when the dangerous href is removed.
    expect(html).toContain('click');
  });

  it('strips an <iframe>', async () => {
    const html = await renderMarkdown('<iframe src="https://evil.example/"></iframe>');
    expect(html).not.toContain('<iframe');
  });

  // Guards against an over-strict allowlist: the markup the CMS legitimately
  // authors, and the attributes the build pipeline injects, must survive.
  it('preserves a markdown table', async () => {
    const html = await renderMarkdown('| a | b |\n|---|---|\n| 1 | 2 |');
    expect(html).toContain('<table');
    expect(html).toContain('<td');
  });

  it('preserves the figure, image, and caption of an ::image-single block', async () => {
    const md = `::image-single
---
url: "https://example.com/foo.jpg"
alt: "An example"
caption: "A caption"
width: 600
---
::`;
    const html = await renderMarkdown(md);
    expect(html).toContain('<figure');
    expect(html).toContain('src="https://example.com/foo.jpg"');
    expect(html).toContain('alt="An example"');
    expect(html).toContain('width="600"');
    expectCaption(html, 'A caption');
  });

  it('preserves the CLS aspect-ratio style the build injects on a bare image', async () => {
    const html = await renderMarkdown('![a](https://example.com/a.png)');
    expect(html).toMatch(/aspect-ratio/);
  });

  it('preserves heading anchor ids', async () => {
    const html = await renderMarkdown('## My Heading');
    expect(html).toMatch(/id="my-heading"/);
  });
});
