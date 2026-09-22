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

import MarkdownIt from 'markdown-it';

const API =
  process.env.PUBLIC_API_BASE_URL || 'https://i2i.icjia-api.cloud';

/** Parser for rawText() only — see the note there for why it is not the one
 *  in lib/markdown.ts. `html: true` so inline HTML in a CMS body becomes tags
 *  to strip rather than literal angle brackets in the index. */
const md = new MarkdownIt({ html: true });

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
/**
 * Whether a GraphQL type exposes a field. Used to ask for CMS fields that may
 * not exist yet (`isArchived`, added to every collection type in Week 8)
 * without failing the build against a CMS that has not been updated: GraphQL
 * rejects a query naming an unknown field, so the field is only requested
 * where introspection says it is there. One introspection per type per build.
 */
const typeFieldsCache = new Map<string, Promise<Set<string>>>();

export function strapiTypeHasField(typeName: string, field: string): Promise<boolean> {
  if (!typeFieldsCache.has(typeName)) {
    typeFieldsCache.set(
      typeName,
      (async () => {
        try {
          const res = await fetch(`${API}/graphql`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              query: `{ __type(name: ${JSON.stringify(typeName)}) { fields { name } } }`,
            }),
          });
          const json = (await res.json()) as {
            data?: { __type?: { fields?: { name: string }[] } | null };
          };
          return new Set((json.data?.__type?.fields ?? []).map((f) => f.name));
        } catch (err) {
          console.warn(
            `[strapi] could not introspect ${typeName}:`,
            err instanceof Error ? err.message : err,
          );
          return new Set<string>();
        }
      })(),
    );
  }
  return typeFieldsCache.get(typeName)!.then((fields) => fields.has(field));
}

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

/**
 * Readable plain text of a CMS body field, for the search index.
 *
 * Consumed only by search — Fuse's `rawText` key and the excerpt shown on a
 * result card (src/pages/search.astro). Both are case-insensitive, so this
 * keeps the text readable rather than normalizing it away.
 *
 * It used to strip tags and then replace every non-alphanumeric with a space,
 * lowercasing the result. That was ported from creators/createMarkdown*.js,
 * where the output was only ever matched against and never shown. Two
 * consequences, both now visible on a result card:
 *
 *   - `&nbsp;` became the bare word "nbsp" — the ampersand and semicolon were
 *     stripped as non-alphanumeric, leaving the entity NAME behind as an
 *     indexed, matchable token. Same for `&amp;` -> "amp", and so on.
 *   - Excerpts read as lowercase, punctuation-free mush next to the properly
 *     cased excerpts from hand-coded pages, which look like different systems.
 *
 * So: decode entities BEFORE any stripping (order is the whole fix), keep case
 * and sentence punctuation, and collapse whitespace. Matching is unaffected —
 * Fuse runs with isCaseSensitive: false and matches substrings, not tokens.
 */
export function rawText(body: string | null | undefined): string {
  if (!body) return '';

  // Render the markdown properly rather than pattern-matching it away. The
  // parser already knows what a heading, a link and an entity are, and it is
  // the same markdown-it the site renders with — so the index cannot disagree
  // with the page about what the words are.
  //
  // A bare instance on purpose: renderMarkdown() in lib/markdown.ts is async
  // and resolves CMS images over the network, neither of which belongs in a
  // synchronous text extraction that runs once per CMS entry per build.
  return (
    md
      .render(body)
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]*>?/gm, ' ')
      // markdown-it decodes entities it recognizes in the source, but re-encodes
      // the five HTML-significant ones on output, so `R&D` arrives here as
      // `R&amp;D`. Left alone they would index as the word "amp".
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;/gi, '"')
      .replace(/&#0*39;|&apos;/gi, "'")
      .replace(/&nbsp;/gi, ' ')
      // Anything still in entity form is not worth guessing at; a space beats
      // leaving "trade" or "8482" behind as a searchable word.
      .replace(/&[a-z]+[0-9]*;|&#x?[0-9a-f]+;/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

/**
 * The same normalization, named for the other field that needs it.
 *
 * `summary` is authored in Strapi as markdown but consumed everywhere as plain
 * text: card copy, search result text, and — the one that matters — the page's
 * meta description and og:description. One biography's summary begins
 * `**Dr. Tasha Williams**`, and those asterisks were being served to Google and
 * to social previews verbatim, as well as printed on the card.
 *
 * Nullish in, nullish out: several callers distinguish "no summary" from an
 * empty one, and BaseLayout falls back to a site default on absence.
 */
export function plainText<T extends string | null | undefined>(
  value: T,
): T extends string ? string : T {
  return (value ? rawText(value) : value) as T extends string ? string : T;
}
