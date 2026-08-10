// Unit tests for src/lib/cohorts.ts.
//
// The gap counts drive a status panel that i2i staff read as a to-do list, so
// they have to be right — particularly the de-duplication, since six
// organizations sit in both Cohort II and Cohort III and must not be counted
// (or requested) twice.

import { describe, it, expect } from 'vitest';
import { cohorts, uniqueOrgs, cohortGaps, type Cohort } from '~/lib/cohorts';

describe('cohort rosters', () => {
  it('has the four cohorts the annotations call for', () => {
    expect(cohorts.map((c) => c.id)).toEqual([
      'cohort-1',
      'cohort-2',
      'cohort-3',
      'cohort-4',
    ]);
  });

  it('only Cohort I has logos so far', () => {
    for (const c of cohorts) {
      const withLogo = c.orgs.filter((o) => o.logo).length;
      expect(withLogo).toBe(c.id === 'cohort-1' ? c.orgs.length : 0);
    }
  });

  it('flags Cohort III as a possibly-incomplete roster', () => {
    const c3 = cohorts.find((c) => c.id === 'cohort-3')!;
    expect(c3.rosterIncomplete).toMatch(/incomplete/i);
    // The other rosters make no such claim.
    for (const c of cohorts.filter((x) => x.id !== 'cohort-3')) {
      expect(c.rosterIncomplete).toBeUndefined();
    }
  });

  it('Cohort IV is a placeholder with no roster', () => {
    const c4 = cohorts.find((c) => c.id === 'cohort-4')!;
    expect(c4.comingSoon).toBe(true);
    expect(c4.orgs).toHaveLength(0);
  });
});

describe('uniqueOrgs', () => {
  it('de-duplicates organizations that appear in more than one cohort', () => {
    const memberships = cohorts.reduce((n, c) => n + c.orgs.length, 0);
    const unique = uniqueOrgs().length;
    expect(unique).toBeLessThan(memberships);
    // The six known repeats between Cohorts II and III.
    expect(memberships - unique).toBe(6);
  });

  it('lists each known repeat exactly once', () => {
    const names = uniqueOrgs().map((o) => o.name);
    for (const repeated of [
      'A&L Youth and Family Services',
      'And Rise Women Inc',
      'Box United',
      'Chicago Cultural Performing Arts & Media Alliance',
      'House of Hope Foundation',
      'Kidz Express',
    ]) {
      expect(names.filter((n) => n === repeated)).toHaveLength(1);
    }
  });

  it('prefers the record that carries a logo when an org repeats', () => {
    const withLogo = { name: 'Repeat Org', logo: {} as never };
    const without = { name: 'Repeat Org' };
    const list: Cohort[] = [
      { id: 'a', title: 'A', orgs: [without] },
      { id: 'b', title: 'B', orgs: [withLogo] },
    ];
    expect(uniqueOrgs(list)).toHaveLength(1);
    expect(uniqueOrgs(list)[0]!.logo).toBeDefined();
  });
});

describe('cohortGaps', () => {
  it('counts logos against distinct organizations, not memberships', () => {
    const g = cohortGaps();
    expect(g.totalOrgs).toBe(uniqueOrgs().length);
    expect(g.withLogo + g.missingLogo).toBe(g.totalOrgs);
  });

  it('reports the current shortfall', () => {
    const g = cohortGaps();
    // Cohort I's nine are the only logos on hand today. This assertion is
    // meant to change as content arrives — that is the point of the panel.
    expect(g.withLogo).toBe(9);
    expect(g.missingLogo).toBeGreaterThan(0);
  });

  it('does not ask for a website link when a spotlight profile exists', () => {
    const list: Cohort[] = [
      {
        id: 'x',
        title: 'X',
        orgs: [
          { name: 'Has spotlight', spotlight: 'some-slug' },
          { name: 'Has url', url: 'https://example.org' },
          { name: 'Has neither' },
        ],
      },
    ];
    expect(cohortGaps(list).missingUrl).toBe(1);
  });

  it('surfaces every cohort whose roster is in doubt', () => {
    expect(cohortGaps().incompleteRosters).toEqual(['Cohort III']);
  });

  it('reports no gaps once everything is supplied', () => {
    const list: Cohort[] = [
      {
        id: 'done',
        title: 'Done',
        orgs: [{ name: 'Complete Org', logo: {} as never, url: 'https://example.org' }],
      },
    ];
    const g = cohortGaps(list);
    expect(g.missingLogo).toBe(0);
    expect(g.missingUrl).toBe(0);
    expect(g.incompleteRosters).toEqual([]);
  });
});
