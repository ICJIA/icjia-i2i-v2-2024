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
    // Output is lowercased — this feeds the search index, where case would
    // only make matching harder.
    expect(out).toContain('heading');
    expect(out).toContain('bold');
    expect(out).not.toContain('**');
    expect(out).not.toContain('#');
  });

  it('lowercases, so search matching is case-insensitive by construction', () => {
    expect(rawText('CAPACITY Building')).toBe('capacity building');
  });

  it('strips HTML tags as well as markdown', () => {
    expect(rawText('<p>Hello <strong>there</strong></p>')).toBe('hello there');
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
