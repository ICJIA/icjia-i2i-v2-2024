import { afterEach, describe, expect, it } from 'vitest';
import { archiveAnchor, archiveHref, forcedArchive, isArchived } from '../../src/lib/archive';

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
