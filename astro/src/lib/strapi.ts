// Build-time GraphQL fetcher for the Strapi i2i CMS.
//
// Replaces the per-collection axios calls scattered across:
//   creators/createMarkdownPages.js
//   creators/createMarkdownBiographies.js
//   creators/createMarkdownAnnouncements.js
//   creators/createMarkdownSpotlights.js
//   creators/createMarkdownGraduations.js
//   creators/createMarkdownCohorts.js
//
// Single endpoint, single helper, used by every content collection in
// src/content.config.ts. No filesystem fixtures, no two-stage pipeline.

const API =
  process.env.PUBLIC_API_BASE_URL || 'https://i2i.icjia-api.cloud';

export interface StrapiResponse<T> {
  data?: { [key: string]: { data?: T[] } };
  errors?: Array<{ message: string }>;
}

/**
 * Run a GraphQL query against the Strapi /graphql endpoint and return the
 * inner `data[<collectionName>].data` array. Throws on transport failure or
 * GraphQL errors so a broken CMS fails the build loudly rather than emitting
 * an empty site.
 */
export async function strapiQuery<T = unknown>(
  collectionName: string,
  query: string,
): Promise<T[]> {
  const res = await fetch(`${API}/graphql`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ query }),
  });

  if (!res.ok) {
    throw new Error(
      `[strapi] ${collectionName}: HTTP ${res.status} ${res.statusText}`,
    );
  }

  const json = (await res.json()) as StrapiResponse<T>;
  if (json.errors?.length) {
    const messages = json.errors.map((e) => e.message).join('; ');
    throw new Error(`[strapi] ${collectionName}: GraphQL error — ${messages}`);
  }

  return json.data?.[collectionName]?.data ?? [];
}

/** Resolve a Strapi-relative upload URL to an absolute one. */
export function absoluteMediaURL(relativeUrl: string | undefined): string {
  // Root-relative, NOT https://i2i.illinois.gov/headshot.png. That absolute
  // form is same-origin only on production; on any branch or preview deploy it
  // is cross-origin and blocked outright by `img-src 'self' data:
  // https://i2i.icjia-api.cloud` in netlify.toml — which is exactly how every
  // headshot-less bio broke on the v3 deploy. The file is astro/public/headshot.png.
  if (!relativeUrl) return '/headshot.png';
  if (relativeUrl.startsWith('http')) return relativeUrl;
  return `${API}${relativeUrl}`;
}

/** Strip HTML tags + non-alphanumerics + collapse whitespace.
 *  Mirrors the rawText logic in creators/createMarkdown*.js so the search
 *  index keeps the same shape. */
export function rawText(body: string | null | undefined): string {
  if (!body) return '';
  return body
    .replace(/<[^>]*>?/gm, '')
    .replace(/[^a-z0-9]/gi, ' ')
    .replace(/\s\s+/g, ' ')
    .trim()
    .toLowerCase();
}
