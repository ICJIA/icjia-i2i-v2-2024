// dates.mjs — how the portal shows dates, and the progress report's diary
// weeks. Pure; unit-tested in tests/unit/docsPortalDates.test.ts.

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** "2026-07-23" → "July 23, 2026". */
export function formatDate(iso) {
  const m = DATE_RE.exec(iso);
  return `${MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}`;
}

const MONTH = `(?:${MONTHS.join('|')})`;

// A diary week label, in the only three shapes docs/v3/build-report.sh lets
// through its day-level-date check:
//   Week 8 · September 20–26, 2026
//   Week 5 · August 30 – September 5, 2026
//   Week 22 · December 27, 2026 – January 2, 2027
// Groups: 1 week number, 2 first month, 3 first day, 4 first year (third shape
// only), 5 closing year.
const WEEK_LABEL = new RegExp(
  `Week (\\d+) · (${MONTH}) (\\d{1,2})(?:, (\\d{4}))?(?:–\\d{1,2}| – ${MONTH} \\d{1,2}), (\\d{4})`,
  'g',
);

/**
 * The newest diary week named anywhere in a document: the label verbatim, its
 * number, and its first day as YYYY-MM-DD. null when the document names none.
 */
export function latestWeek(html) {
  let best = null;
  for (const m of html.matchAll(WEEK_LABEL)) {
    const week = Number(m[1]);
    if (best && week <= best.week) continue;
    const month = String(MONTHS.indexOf(m[2]) + 1).padStart(2, '0');
    best = { label: m[0], week, start: `${m[4] ?? m[5]}-${month}-${m[3].padStart(2, '0')}` };
  }
  return best;
}
