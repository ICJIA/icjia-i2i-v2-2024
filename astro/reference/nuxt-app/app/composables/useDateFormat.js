/**
 * Lightweight date formatting utilities to replace moment.js.
 * Uses native Intl.DateTimeFormat and Intl.RelativeTimeFormat.
 */

const DIVISIONS = [
  { amount: 60, name: "seconds" },
  { amount: 60, name: "minutes" },
  { amount: 24, name: "hours" },
  { amount: 7, name: "days" },
  { amount: 4.34524, name: "weeks" },
  { amount: 12, name: "months" },
  { amount: Number.POSITIVE_INFINITY, name: "years" },
];

/**
 * Returns a relative time string like "3 days ago" or "in 2 hours".
 * Replacement for moment(date).fromNow().
 */
export function timeAgo(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  let duration = (date - now) / 1000;

  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  for (const division of DIVISIONS) {
    if (Math.abs(duration) < division.amount) {
      return rtf.format(Math.round(duration), division.name);
    }
    duration /= division.amount;
  }
  return rtf.format(Math.round(duration), "years");
}

/**
 * Formats a date as "MMM D, YYYY" (e.g., "Jan 5, 2026").
 * Replacement for moment(date).format("MMM D, YYYY").
 */
export function formatDateShort(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Formats a date as "MMMM YYYY" (e.g., "January 2026").
 * Replacement for moment(date).format("MMMM YYYY").
 */
export function formatDateMonthYear(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
  });
}
