// Unit tests for src/lib/strapi.ts.
//
// absoluteMediaURL had a real bug worth pinning: its no-headshot fallback
// returned an ABSOLUTE production URL (https://i2i.illinois.gov/headshot.png).
// That is same-origin only on production; on a branch or preview deploy it is
// cross-origin and blocked by the site's img-src policy, so every bio without a
// photo showed a broken image. The failure is invisible on production, which is
// exactly why it needs a test.

import { describe, it, expect } from 'vitest';
import { absoluteMediaURL, rawText } from '~/lib/strapi';

describe('absoluteMediaURL', () => {
  it('falls back to a ROOT-RELATIVE placeholder, never an absolute one', () => {
    const fallback = absoluteMediaURL(undefined);
    expect(fallback).toBe('/headshot.png');
    // The specific regression: an absolute production URL breaks on every
    // origin except production itself.
    expect(fallback).not.toMatch(/^https?:\/\//);
    expect(fallback).not.toContain('i2i.illinois.gov');
  });

  it('uses the same fallback for an empty string', () => {
    expect(absoluteMediaURL('')).toBe('/headshot.png');
  });

  it('passes an already-absolute URL through untouched', () => {
    const url = 'https://i2i.icjia-api.cloud/uploads/photo.jpg';
    expect(absoluteMediaURL(url)).toBe(url);
  });

  it('leaves http as well as https alone', () => {
    expect(absoluteMediaURL('http://example.org/a.png')).toBe('http://example.org/a.png');
  });

  it('prefixes a Strapi-relative path with the API origin', () => {
    const out = absoluteMediaURL('/uploads/photo.jpg');
    expect(out).toMatch(/^https?:\/\//);
    expect(out).toMatch(/\/uploads\/photo\.jpg$/);
  });

  it('never returns a protocol-relative URL', () => {
    // "//host/path" inherits the page's protocol and is a common source of
    // mixed-content surprises.
    for (const input of [undefined, '', '/uploads/x.jpg']) {
      expect(absoluteMediaURL(input)).not.toMatch(/^\/\//);
    }
  });
});

describe('rawText', () => {
  it('returns an empty string for null, undefined and empty input', () => {
    expect(rawText(null)).toBe('');
    expect(rawText(undefined)).toBe('');
    expect(rawText('')).toBe('');
  });

  it('strips markdown formatting down to readable words', () => {
    const out = rawText('# Heading\n\nSome **bold** and *italic* text.');
    expect(out).toContain('Heading');
    expect(out).toContain('bold');
    expect(out).not.toContain('**');
    expect(out).not.toContain('#');
  });

  // This output is no longer only matched against — search result cards show
  // an excerpt of it around the hit, so it has to read like the page it came
  // from. It used to be lowercased and stripped of all punctuation, which made
  // CMS excerpts look broken beside excerpts from hand-coded pages. Fuse runs
  // with isCaseSensitive: false, so nothing about matching depends on case.
  it('preserves case and sentence punctuation, because excerpts are displayed', () => {
    expect(rawText('CAPACITY Building')).toBe('CAPACITY Building');
    expect(rawText('Ready? Then go. Really!')).toBe('Ready? Then go. Really!');
  });

  it('strips HTML tags as well as markdown', () => {
    expect(rawText('<p>Hello <strong>there</strong></p>')).toBe('Hello there');
  });

  // The bug that prompted all this: the homepage indexed the literal word
  // "nbsp". The old implementation stripped every non-alphanumeric character,
  // which removed the & and the ; from `&nbsp;` and left the entity NAME
  // behind as a real, matchable, meaningless token.
  it('decodes entities instead of leaving their names as words', () => {
    expect(rawText('Welcome&nbsp;message')).toBe('Welcome message');
    expect(rawText('R&amp;D')).toBe('R&D');
    expect(rawText('ICJIA&rsquo;s hub')).toBe('ICJIA’s hub');
    for (const name of ['nbsp', 'amp', 'rsquo', 'quot', 'mdash']) {
      expect(rawText(`a &${name}; b`)).not.toMatch(new RegExp(`\\b${name}\\b`));
    }
  });

  it('drops entities it cannot name rather than indexing the digits', () => {
    const out = rawText('Acme&trade; and &#8482; and &#x2122;');
    expect(out).not.toMatch(/trade|8482|x?2122/);
    expect(out).toContain('Acme');
  });

  it('collapses runs of whitespace to single spaces', () => {
    expect(rawText('one\n\n\ntwo    three')).toBe('one two three');
  });

  it('keeps link text but drops the URL machinery', () => {
    const out = rawText('See [the guide](https://example.org/guide) for details.');
    expect(out).toContain('the guide');
    expect(out).not.toContain('](');
  });

  it('produces text suitable for a search index — no markup characters', () => {
    const out = rawText('## Title\n\n- item one\n- item two\n\n`code`');
    expect(out).not.toMatch(/[#*`]/);
  });
});
