import { describe, expect, it } from 'vitest';
import { formatDate, latestWeek } from '../../docs-portal/lib/dates.mjs';

// The progress report's card shows the newest diary week, read from the report
// itself — current on every rebuild, and never a day-level date of its own
// (docs/v3/build-report.sh allows day-level dates only inside week labels).
describe('docs portal: dates', () => {
  it('formats an ISO date the way the cards show it', () => {
    expect(formatDate('2026-07-23')).toBe('July 23, 2026');
    expect(formatDate('2026-09-02')).toBe('September 2, 2026');
  });

  it('finds the newest diary week, whatever order the weeks appear in', () => {
    const html =
      '<h3 id="a">Week 8 · September 20–26, 2026</h3>' +
      '<h3 id="b">Week 3 · August 16–22, 2026</h3>' +
      '<h3 id="c">Week 1 · August 2–8, 2026</h3>';
    expect(latestWeek(html)).toEqual({
      label: 'Week 8 · September 20–26, 2026',
      week: 8,
      start: '2026-09-20',
    });
  });

  it('reads a week that crosses a month', () => {
    expect(latestWeek('<h3>Week 5 · August 30 – September 5, 2026</h3>')).toEqual({
      label: 'Week 5 · August 30 – September 5, 2026',
      week: 5,
      start: '2026-08-30',
    });
  });

  it('reads a week that crosses a year, dating it from its first day', () => {
    expect(latestWeek('<h3>Week 22 · December 27, 2026 – January 2, 2027</h3>')).toEqual({
      label: 'Week 22 · December 27, 2026 – January 2, 2027',
      week: 22,
      start: '2026-12-27',
    });
  });

  it('returns null when the document names no week', () => {
    expect(latestWeek('<p>No diary here.</p>')).toBeNull();
    // A single day is not one of the permitted week shapes.
    expect(latestWeek('<p>Week 9 · September 28, 2026</p>')).toBeNull();
  });
});
