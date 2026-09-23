// Unit tests for src/lib/navConfig.ts.
//
// Two classes of bug live here and neither is loud:
//
//  1. A missing trailing slash. i2i's canonical URLs all end in "/"
//     (astro.config.ts sets trailingSlash: 'always'), so a bare path silently
//     splits one page across two rows in analytics.
//  2. A link to a page that no longer exists. The v3 rebuild merged
//     /grant-opportunities/ away and renamed several menu labels; a stale entry
//     here produces a 404 that nothing else catches until a visitor hits it.

import { describe, it, expect } from 'vitest';
import { navMenu, footerMenu, type NavItem, type NavChild } from '~/lib/navConfig';

/** Every internal link across both menus, flattened. */
function internalLinks(): string[] {
  const out: string[] = [];
  const push = (link: string | undefined, external: boolean | undefined) => {
    if (link && !external && !link.startsWith('http')) out.push(link);
  };
  for (const item of [...navMenu, ...footerMenu] as NavItem[]) {
    push(item.link, item.external);
    for (const child of (item.children ?? []) as NavChild[]) {
      push(child.link, child.external);
    }
  }
  return out;
}

describe('navigation links', () => {
  it('finds links to check', () => {
    expect(internalLinks().length).toBeGreaterThan(5);
  });

  it('every internal link ends in a trailing slash', () => {
    // trailingSlash: 'always'. A bare path is not a 404, which is what makes
    // this worth asserting — it just quietly splits the analytics row.
    const offenders = internalLinks().filter((l) => l !== '/' && !l.endsWith('/'));
    expect(offenders).toEqual([]);
  });

  it('every internal link is root-relative', () => {
    const offenders = internalLinks().filter((l) => !l.startsWith('/'));
    expect(offenders).toEqual([]);
  });

  it('external links are flagged as external and absolute', () => {
    const all = [...navMenu, ...footerMenu] as NavItem[];
    for (const item of all) {
      if (item.external) expect(item.link).toMatch(/^https?:\/\//);
    }
  });
});

describe('navigation labels', () => {
  /** Every visible label across both menus. */
  function labels(): string[] {
    const out: string[] = [];
    for (const item of [...navMenu, ...footerMenu] as NavItem[]) {
      if (item.main) out.push(item.main);
      for (const child of (item.children ?? []) as NavChild[]) {
        if (child.title) out.push(child.title);
      }
    }
    return out;
  }

  it('applies the v3 renames from the annotations', () => {
    const l = labels();
    expect(l).toContain('Announcements');
    expect(l).toContain('The i2i Cohorts');
    expect(l).toContain('Cohort Graduations');
  });

  it('no pre-v3 label survives anywhere', () => {
    const l = labels().map((x) => x.toLowerCase());
    for (const old of [
      'special announcements',
      '2023 inaugural cohort',
      '2023 i2i graduation',
    ]) {
      expect(l).not.toContain(old);
    }
  });

  it('every entry that is not a divider has a label', () => {
    for (const item of [...navMenu, ...footerMenu] as NavItem[]) {
      expect(item.main).toBeTruthy();
      for (const child of (item.children ?? []) as NavChild[]) {
        if (child.divider) continue;
        expect(child.title, `child of ${item.main} has no title`).toBeTruthy();
      }
    }
  });

  // The listing, not the 2023 page: archiving that page would otherwise leave
  // the menu pointing at a notice.
  it('Cohort Graduations opens the graduations listing', () => {
    const resources = navMenu.find((m) => m.main === 'Resources')!;
    const grads = (resources.children ?? []).find((c) => c.title === 'Cohort Graduations');
    expect(grads?.link).toBe('/graduations/');
  });

  it('links to the Community Spotlight form v3 added', () => {
    expect(internalLinks()).toContain('/spotlight-submission/');
  });

  // The PARLOR page moved onto its own route during the v3 rebuild and had no
  // menu entry at all, so it was reachable only by typing the URL. SiteNav
  // renders navMenu twice — desktop dropdown and mobile drawer — so one entry
  // covers both.
  it('links to the PARLOR page from the Resources menu', () => {
    const resources = navMenu.find((m) => m.main === 'Resources');
    expect(resources).toBeTruthy();
    const links = (resources!.children ?? []).map((c) => c.link);
    expect(links).toContain('/program-approach/');
  });

  it('labels the PARLOR link by what the page is called, not its URL', () => {
    // A visitor looking for "PARLOR" should see the word. /program-approach/
    // is a legacy slug kept so existing links keep working.
    const resources = navMenu.find((m) => m.main === 'Resources')!;
    const parlor = (resources.children ?? []).find((c) => c.link === '/program-approach/');
    expect(parlor?.title).toMatch(/parlor/i);
  });
});
