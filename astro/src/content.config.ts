// Astro 6 Content Collections, sourced live from the Strapi GraphQL API.
//
// THIS FILE REPLACES THE ENTIRE /creators DIRECTORY:
//   - createMarkdownPages.js      → collection 'pages'
//   - createMarkdownBiographies.js → collection 'biographies'
//   - createMarkdownAnnouncements.js → collection 'announcements'
//   - createMarkdownSpotlights.js   → collection 'spotlights'
//   - createMarkdownGraduations.js  → collection 'graduations'
//   - createMarkdownCohorts.js      → collection 'cohorts'
//   - createManualPages.js          → static array below (unchanged)
//   - createSearchIndex.mjs         → src/lib/buildSearchIndex.ts (next)
//   - createSitemap.mjs             → @astrojs/sitemap (auto)
//   - createSiteRoutes.js           → unnecessary; Astro generates routes from getStaticPaths
//   - createContentDirectory.js     → unnecessary; no fixtures to clean
//
// No prebuild step, no markdown fixtures on disk, no JSON checked into the
// repo. The build is one process: `astro build`.

import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import type { Loader } from 'astro/loaders';
import { strapiTypeHasField, strapiQuery, absoluteMediaURL, rawText, plainText } from './lib/strapi';
import { cmsAlt } from './lib/mediaAlt';
import { forcedArchive, isArchived } from './lib/archive';

// ─── Shared zod helpers ─────────────────────────────────────────────────

const mediaFormatSchema = z
  .object({
    url: z.string().optional(),
    width: z.number().optional(),
    height: z.number().optional(),
  })
  .partial();

const mediaSchema = z.object({
  url: z.string().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  caption: z.string().nullable().optional(),
  /** The media library's alt text — the one place editors write it. */
  alternativeText: z.string().nullable().optional(),
  formats: z
    .object({
      thumbnail: mediaFormatSchema.optional(),
      small: mediaFormatSchema.optional(),
      medium: mediaFormatSchema.optional(),
      large: mediaFormatSchema.optional(),
    })
    .partial()
    .optional(),
});

// ─── isArchived (Week 8) ────────────────────────────────────────────────
// Every collection type carries an `isArchived` toggle in the CMS (default
// false). Rows marked true leave their normal place on the site and are listed,
// in full, on /archive/ — see lib/archive.ts. The field is only requested where
// the CMS actually has it, so a build against an older CMS still succeeds,
// with nothing archived.
const ARCHIVE_TYPES = ['Biography', 'Page', 'Announcement', 'Spotlight', 'Graduation', 'Cohort'] as const;
type ArchiveType = (typeof ARCHIVE_TYPES)[number];
const archiveFieldPresent: Record<ArchiveType, boolean> = Object.fromEntries(
  await Promise.all(
    ARCHIVE_TYPES.map(async (t) => [t, await strapiTypeHasField(t, 'isArchived')] as const),
  ),
) as Record<ArchiveType, boolean>;
const archivedSel = (t: ArchiveType): string => (archiveFieldPresent[t] ? 'isArchived' : '');

// ─── Loader factory ─────────────────────────────────────────────────────
// Wraps strapiQuery() into the Loader API shape Astro 6 expects.

interface StrapiItem {
  id: string;
  attributes: Record<string, unknown> & { slug?: string };
}

function strapiLoader(collectionName: string, query: string): Loader {
  return {
    name: `strapi-${collectionName}`,
    load: async ({ store, parseData, logger }) => {
      const items = await strapiQuery<StrapiItem>(collectionName, query);
      store.clear();
      for (const item of items) {
        const slug = item.attributes.slug;
        if (!slug) continue;
        const data = await parseData({
          id: slug,
          data: { id: item.id, ...item.attributes },
        });
        store.set({ id: slug, data });
      }
      logger.info(`Loaded ${items.length} ${collectionName} from Strapi.`);
    },
  };
}

// ─── 1. biographies ─────────────────────────────────────────────────────
// Source: creators/createMarkdownBiographies.js

const biographies = defineCollection({
  loader: strapiLoader(
    'biographies',
    `query {
      biographies {
        data {
          id
          attributes {
            firstName lastName email
            body: bio
            position: title
            title: fullName
            summary: bio
            affiliation fullName slug sortField sortModifier suffix
            searchMeta createdAt updatedAt publishedAt ${archivedSel('Biography')}
            headshot {
              data {
                attributes {
                  name caption alternativeText url formats
                }
              }
            }
          }
        }
      }
    }`,
  ),
  schema: z
    .object({
      id: z.string(),
      firstName: z.string().nullable().optional(),
      lastName: z.string().nullable().optional(),
      email: z.string().nullable().optional(),
      title: z.string().trim(),
      position: z.string().nullable().optional(),
      summary: z.string().nullable().optional(),
      body: z.string().nullable().optional(),
      affiliation: z.string().nullable().optional(),
      fullName: z.string().nullable().optional(),
      slug: z.string(),
      sortField: z.string().nullable().optional(),
      sortModifier: z.number().nullable().optional(),
      suffix: z.string().nullable().optional(),
      searchMeta: z.string().nullable().optional(),
      createdAt: z.string().optional(),
      updatedAt: z.string().optional(),
      publishedAt: z.string().optional(),
      isArchived: z.boolean().nullable().optional(),
      headshot: z
        .object({
          data: z
            .object({ attributes: mediaSchema.optional() })
            .nullable()
            .optional(),
        })
        .nullable()
        .optional(),
    })
    .transform((data) => ({
      ...data,
      archived: isArchived(data.isArchived) || forcedArchive('biography', data.slug),
      // `summary` is markdown in Strapi but plain text everywhere it is used —
      // card copy, search results, and the meta/og description Google and social
      // previews display. One bio starts `**Dr. Tasha Williams**` and shipped
      // those asterisks to all three. See plainText() in lib/strapi.ts.
      summary: plainText(data.summary),
      // Prefer a LARGER Strapi format than `thumbnail`. Headshots render at
      // 120 CSS px with srcset variants up to 360w, but Strapi's thumbnail is
      // only ~104x156. Sharp will not upscale, so the 240w and 360w candidates
      // were both capped at 156px while still being ADVERTISED as 240w/360w —
      // on a 2x display the browser picked a 240w entry, got a 156px file, and
      // upscaled it itself. That is why headshots looked soft next to the main
      // site. medium/small are ~500px, covering every variant with room to
      // spare; Sharp downscales them, so shipped bytes barely move.
      headshotURL: absoluteMediaURL(
        data.headshot?.data?.attributes?.formats?.medium?.url ??
          data.headshot?.data?.attributes?.formats?.small?.url ??
          data.headshot?.data?.attributes?.formats?.large?.url ??
          data.headshot?.data?.attributes?.formats?.thumbnail?.url,
      ),
      // Alt text comes from the media library (see lib/mediaAlt.ts); the
      // person's name is only the fallback for a headshot with none.
      headshotAlt: data.headshot?.data
        ? cmsAlt(data.headshot.data.attributes, data.title)
        : `No photograph yet of ${data.title}`,
      // The visible caption under the headshot: the library's caption field if
      // an editor wrote one, otherwise the alt text (see CmsImage).
      headshotCaption: data.headshot?.data?.attributes?.caption?.trim() || null,
      rawText: rawText(data.body),
      hideFromSearch: false,
      hideFromSitemap: false,
    })),
});

// ─── 2. pages ──────────────────────────────────────────────────────────
// Source: creators/createMarkdownPages.js

const pages = defineCollection({
  loader: strapiLoader(
    'pages',
    `query {
      pages {
        data {
          id
          attributes {
            title slug section summary body
            hideFromSearch hideFromSitemap showTableOfContents searchMeta mediaTitle
            createdAt updatedAt publishedAt ${archivedSel('Page')}
            media { data { id attributes { caption alternativeText url formats } } }
          }
        }
      }
    }`,
  ),
  schema: z
    .object({
      id: z.string(),
      title: z.string().trim(),
      slug: z.string(),
      section: z.string().nullable().optional(),
      summary: z.string().nullable().optional(),
      body: z.string().nullable().optional(),
      hideFromSearch: z.boolean().optional(),
      hideFromSitemap: z.boolean().optional(),
      showTableOfContents: z.boolean().optional(),
      searchMeta: z.string().nullable().optional(),
      mediaTitle: z.string().nullable().optional(),
      createdAt: z.string().optional(),
      updatedAt: z.string().optional(),
      publishedAt: z.string().optional(),
      isArchived: z.boolean().nullable().optional(),
      media: z.unknown().optional(),
    })
    .transform((data) => ({
      ...data,
      archived: isArchived(data.isArchived) || forcedArchive('page', data.slug),
      summary: plainText(data.summary),
      rawText: rawText(data.body),
      // Strip the section prefix when computing path; mirrors createMarkdownPages.js.
      path:
        data.slug === 'index'
          ? '/'
          : data.section && data.section !== 'root'
            ? `/${data.section.toLowerCase()}/${data.slug}`
            : `/${data.slug}`,
    })),
});

// ─── 3. announcements ──────────────────────────────────────────────────
// Source: creators/createMarkdownAnnouncements.js

const announcements = defineCollection({
  loader: strapiLoader(
    'announcements',
    `query {
      announcements {
        data {
          id
          attributes {
            title slug dateOverride category summary body
            hideFromSearch hideFromSitemap showTableOfContents searchMeta mediaTitle
            createdAt updatedAt publishedAt ${archivedSel('Announcement')}
            media { data { id attributes { caption alternativeText updatedAt url width height size formats } } }
            splash { data { id attributes { caption alternativeText name formats } } }
            attachments { data { attributes { createdAt updatedAt name alternativeText url ext size } } }
          }
        }
      }
    }`,
  ),
  schema: z
    .object({
      id: z.string(),
      title: z.string().trim(),
      slug: z.string(),
      dateOverride: z.string().nullable().optional(),
      category: z.string().nullable().optional(),
      summary: z.string().nullable().optional(),
      body: z.string().nullable().optional(),
      hideFromSearch: z.boolean().optional(),
      hideFromSitemap: z.boolean().optional(),
      showTableOfContents: z.boolean().optional(),
      searchMeta: z.string().nullable().optional(),
      mediaTitle: z.string().nullable().optional(),
      createdAt: z.string().optional(),
      updatedAt: z.string().optional(),
      publishedAt: z.string().optional(),
      isArchived: z.boolean().nullable().optional(),
      media: z.unknown().optional(),
      splash: z.unknown().optional(),
      attachments: z.unknown().optional(),
    })
    .transform((data) => ({
      ...data,
      archived: isArchived(data.isArchived) || forcedArchive('announcement', data.slug),
      summary: plainText(data.summary),
      postDate: data.dateOverride
        ? new Date(data.dateOverride).toISOString()
        : data.publishedAt
          ? new Date(data.publishedAt).toISOString()
          : new Date().toISOString(),
      rawText: rawText(data.body),
      path: `/announcements/${data.slug}`,
    })),
});

// ─── 4. spotlights ─────────────────────────────────────────────────────
// Source: creators/createMarkdownSpotlights.js

const spotlights = defineCollection({
  loader: strapiLoader(
    'spotlights',
    `query {
      spotlights {
        data {
          id
          attributes {
            title slug tagline cohortURL summary body searchMeta
            hideFromSearch hideFromSitemap showTableOfContents
            createdAt updatedAt publishedAt ${archivedSel('Spotlight')}
            cohort {
              data {
                id attributes { title slug year cohortNumber summary createdAt updatedAt publishedAt }
              }
            }
            logo  { data { id attributes { caption alternativeText updatedAt url width height size formats } } }
            splash { data { id attributes { caption alternativeText updatedAt url width height size formats } } }
            mediaTitle
            media  { data { id attributes { caption alternativeText updatedAt url width height size formats } } }
          }
        }
      }
    }`,
  ),
  schema: z
    .object({
      id: z.string(),
      title: z.string().trim(),
      slug: z.string(),
      tagline: z.string().nullable().optional(),
      cohortURL: z.string().nullable().optional(),
      summary: z.string().nullable().optional(),
      body: z.string().nullable().optional(),
      searchMeta: z.string().nullable().optional(),
      hideFromSearch: z.boolean().optional(),
      hideFromSitemap: z.boolean().optional(),
      showTableOfContents: z.boolean().optional(),
      mediaTitle: z.string().nullable().optional(),
      createdAt: z.string().optional(),
      updatedAt: z.string().optional(),
      publishedAt: z.string().optional(),
      isArchived: z.boolean().nullable().optional(),
      cohort: z.unknown().optional(),
      logo: z.unknown().optional(),
      splash: z.unknown().optional(),
      media: z.unknown().optional(),
    })
    .transform((data) => ({
      ...data,
      archived: isArchived(data.isArchived) || forcedArchive('spotlight', data.slug),
      summary: plainText(data.summary),
      rawText: rawText(data.body),
      path: `/spotlights/${data.slug}`,
    })),
});

// ─── 5. graduations ────────────────────────────────────────────────────
// Source: creators/createMarkdownGraduations.js

const graduations = defineCollection({
  loader: strapiLoader(
    'graduations',
    `query {
      graduations {
        data {
          id
          attributes {
            title slug dateOverride summary body searchMeta mediaTitle
            hideFromSearch hideFromSitemap showTableOfContents
            createdAt updatedAt publishedAt ${archivedSel('Graduation')}
            cardImage { data { id attributes { caption alternativeText updatedAt url width height size formats } } }
            cohort { data { id attributes { title slug year cohortNumber summary } } }
            media   { data { id attributes { caption alternativeText updatedAt url width height size formats } } }
          }
        }
      }
    }`,
  ),
  schema: z
    .object({
      id: z.string(),
      title: z.string().trim(),
      slug: z.string(),
      dateOverride: z.string().nullable().optional(),
      summary: z.string().nullable().optional(),
      body: z.string().nullable().optional(),
      searchMeta: z.string().nullable().optional(),
      mediaTitle: z.string().nullable().optional(),
      hideFromSearch: z.boolean().optional(),
      hideFromSitemap: z.boolean().optional(),
      showTableOfContents: z.boolean().optional(),
      createdAt: z.string().optional(),
      updatedAt: z.string().optional(),
      publishedAt: z.string().optional(),
      isArchived: z.boolean().nullable().optional(),
      cardImage: z.unknown().optional(),
      cohort: z.unknown().optional(),
      media: z.unknown().optional(),
    })
    .transform((data) => ({
      ...data,
      archived: isArchived(data.isArchived) || forcedArchive('graduation', data.slug),
      summary: plainText(data.summary),
      postDate: data.dateOverride
        ? new Date(data.dateOverride).toISOString()
        : data.publishedAt
          ? new Date(data.publishedAt).toISOString()
          : new Date().toISOString(),
      rawText: rawText(data.body),
      path: `/graduations/${data.slug}`,
    })),
});

// ─── 6. cohorts ────────────────────────────────────────────────────────
// Source: creators/createMarkdownCohorts.js

const cohorts = defineCollection({
  loader: strapiLoader(
    'cohorts',
    `query {
      cohorts {
        data {
          id
          attributes {
            title slug year cohortNumber summary updatedAt ${archivedSel('Cohort')}
            spotlights {
              data {
                id
                attributes {
                  title slug summary createdAt publishedAt updatedAt
                  logo { data { id attributes { name alternativeText caption width height formats ext hash size url } } }
                }
              }
            }
          }
        }
      }
    }`,
  ),
  schema: z
    .object({
      id: z.string(),
      title: z.string().trim(),
      slug: z.string(),
      year: z.number().nullable().optional(),
      cohortNumber: z.number().nullable().optional(),
      isArchived: z.boolean().nullable().optional(),
      updatedAt: z.string().optional(),
      summary: z.string().nullable().optional(),
      spotlights: z.unknown().optional(),
    })
    .transform((data) => ({
      ...data,
      archived: isArchived(data.isArchived) || forcedArchive('cohort', data.slug),
      summary: plainText(data.summary),
      path: `/cohorts/${data.slug}`,
    })),
});

export const collections = {
  biographies,
  pages,
  announcements,
  spotlights,
  graduations,
  cohorts,
};
