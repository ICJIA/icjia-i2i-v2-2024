import { afterEach, describe, expect, it } from 'vitest';
import {
  allArchived,
  archiveAnchor,
  archiveHref,
  archiveRequestMailto,
  archivedDate,
  forcedArchive,
  isArchived,
  liveAddress,
} from '../../src/lib/archive';

describe('archive helpers', () => {
  it('builds a stable anchor and link from the kind and slug', () => {
    expect(archiveAnchor('spotlight', 'equiticity')).toBe('spotlight-equiticity');
    expect(archiveHref('spotlight', 'equiticity')).toBe('/archive/#spotlight-equiticity');
  });

  it('archives only a literal true — null (older rows) and undefined (older CMS) do not', () => {
    expect(isArchived(true)).toBe(true);
    expect(isArchived(false)).toBe(false);
    expect(isArchived(null)).toBe(false);
    expect(isArchived(undefined)).toBe(false);
    expect(isArchived('true')).toBe(false);
  });

  // Archived material is kept for reference and asked for by email, quoting
  // the page's address (the user's instruction, September 24, 2026).
  it('gives a page its full address on the live site', () => {
    expect(liveAddress('/graduations/')).toBe('https://i2i.illinois.gov/graduations/');
  });

  it('asks for an archived page by email, naming its full address', () => {
    const address = 'https://i2i.illinois.gov/graduations/2023-i2i-graduation/';
    const href = archiveRequestMailto(address);
    expect(href.startsWith('mailto:cja.info@illinois.gov?')).toBe(true);
    const params = new URLSearchParams(href.slice(href.indexOf('?') + 1));
    expect(params.get('subject')).toBe('Request for an archived i2i web page');
    expect(params.get('body')).toContain(address);
  });

  it('treats a list as archived only when it has entries and every one is archived', () => {
    const entry = (archived: boolean) => ({ data: { archived } });
    expect(allArchived([])).toBe(false);
    expect(allArchived([entry(true)])).toBe(true);
    expect(allArchived([entry(true), entry(true)])).toBe(true);
    expect(allArchived([entry(true), entry(false)])).toBe(false);
  });

  it('dates an archived entry by its last save, and says nothing without a usable date', () => {
    expect(archivedDate('2026-09-23T15:00:00.000Z')).toBe('Sep 23, 2026');
    expect(archivedDate(undefined)).toBe('');
    expect(archivedDate(null)).toBe('');
    expect(archivedDate('')).toBe('');
    expect(archivedDate('not a date')).toBe('');
  });

  describe('ARCHIVE_FORCE preview switch', () => {
    const saved = process.env['ARCHIVE_FORCE'];
    afterEach(() => {
      if (saved === undefined) delete process.env['ARCHIVE_FORCE'];
      else process.env['ARCHIVE_FORCE'] = saved;
    });

    it('is off unless the exact kind:slug is listed', () => {
      delete process.env['ARCHIVE_FORCE'];
      expect(forcedArchive('spotlight', 'equiticity')).toBe(false);
      process.env['ARCHIVE_FORCE'] = 'spotlight:equiticity, announcement:i2i-team-growth';
      expect(forcedArchive('spotlight', 'equiticity')).toBe(true);
      expect(forcedArchive('announcement', 'i2i-team-growth')).toBe(true);
      expect(forcedArchive('biography', 'equiticity')).toBe(false);
    });
  });
});
