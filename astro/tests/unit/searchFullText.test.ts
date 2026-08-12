// Unit tests for the page-text extractor behind site search.
//
// Kept as a pure function precisely so it can be tested without a build: the
// bug it fixes (eleven pages indexed with no body text at all) survived because
// nothing asserted that search covered anything.

import { describe, it, expect } from 'vitest';
import { extractPageText } from '~/integrations/searchFullText';

const page = (main: string) =>
  `<html><head><title>x</title></head><body><header>Nav Overview Search</header>` +
  `<main id="main-content">${main}</main><footer>Privacy Newsletter</footer></body></html>`;

describe('extractPageText', () => {
  it('returns the text inside <main>', () => {
    expect(extractPageText(page('<p>Hello there</p>'))).toBe('Hello there');
  });

  // Otherwise every page matches "Newsletter", "Search" and "Privacy", which
  // makes those words useless as queries.
  it('excludes the header and footer', () => {
    const text = extractPageText(page('<p>Body</p>'));
    expect(text).not.toMatch(/Nav|Overview|Privacy|Newsletter/);
  });

  it('drops script and style content', () => {
    const text = extractPageText(
      page('<style>.a{color:red}</style><script>var secret = 1;</script><p>Kept</p>'),
    );
    expect(text).toBe('Kept');
  });

  it('keeps image alt text', () => {
    // Load-bearing on /cohorts/, where the organization names a reader sees are
    // largely logo alt attributes.
    const text = extractPageText(page('<img src="a.png" alt="Bella Ease logo"><p>x</p>'));
    expect(text).toContain('Bella Ease logo');
  });

  it('drops anything marked data-search-skip', () => {
    const text = extractPageText(
      page('<aside data-search-skip><h2>Content needed</h2></aside><p>Real copy</p>'),
    );
    expect(text).toBe('Real copy');
    expect(text).not.toMatch(/Content needed/);
  });

  it('drops a skipped inline element without eating what follows', () => {
    const text = extractPageText(
      page('<span data-search-skip>Logo needed</span><p>Kidz Express</p>'),
    );
    expect(text).not.toMatch(/Logo needed/);
    expect(text).toContain('Kidz Express');
  });

  it('decodes the entities pandoc-free Astro output actually emits', () => {
    const text = extractPageText(
      page('<p>A&amp;L Youth &mdash; i2i&rsquo;s partner &ldquo;here&rdquo;</p>'),
    );
    expect(text).toBe('A&L Youth — i2i’s partner "here"'.replace('’', "'"));
  });

  it('collapses whitespace so multi-line markup matches as a phrase', () => {
    const text = extractPageText(page('<p>Capacity\n   building\tservices</p>'));
    expect(text).toBe('Capacity building services');
  });

  // Defensive: indexing a whole document would pull in nav and footer for every
  // page, which is worse than indexing nothing.
  it('returns empty when there is no <main>', () => {
    expect(extractPageText('<html><body><p>Loose</p></body></html>')).toBe('');
  });
});
