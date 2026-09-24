// Manual pages — port of creators/createManualPages.js.
//
// These are sitemap/search-index entries for routes that aren't backed by a
// Strapi CMS entry but are still real pages on the site.
// (Used by buildSearchIndex.ts to round out the search index.)
//
// `path` and `url` use trailing slashes to match the site's canonical form
// (astro.config.ts: trailingSlash: 'always').

export interface ManualPage {
  id: string;
  title: string;
  slug: string;
  summary: string;
  searchMeta: string;
  path: string;
  url: string;
  hideFromSearch?: boolean;
  hideFromSitemap?: boolean;
}

const SITE = 'https://i2i.illinois.gov';

export const manualPages: ManualPage[] = [
  // Week 8: retired content is kept readable on one page rather than deleted.
  {
    id: 'manual-archive',
    title: 'Archive',
    slug: 'archive',
    summary: 'Content i2i has archived, kept in full so it stays available to everyone.',
    searchMeta: 'archive archived retired old previous former',
    path: '/archive/',
    url: `${SITE}/archive/`,
    // Kept for reference and asked for by email: not searchable, not in
    // the sitemap, not linked (src/lib/archive.ts).
    hideFromSearch: true,
    hideFromSitemap: true,
  },
  {
    id: 'manual-graduations',
    title: 'Cohort Graduations',
    slug: 'graduations',
    summary: 'i2i cohort graduations',
    searchMeta: 'graduations cohorts inaugural',
    path: '/graduations/',
    url: `${SITE}/graduations/`,
  },
  {
    id: 'manual-program-overview',
    title: 'i2i Overview',
    slug: 'program-overview',
    summary: 'How i2i builds capacity for Illinois grassroots community organizations.',
    searchMeta: 'overview history approach parlor',
    path: '/program-overview/',
    url: `${SITE}/program-overview/`,
  },
  // v3 moved the PARLOR content off /program-overview/ onto its own route and
  // renamed it. Nothing added a search entry, so "PARLOR" returned no results
  // for the page entirely about PARLOR.
  {
    id: 'manual-program-approach',
    title: 'The PARLOR Process',
    slug: 'program-approach',
    summary:
      'The PARLOR Process is an evidence-informed approach used as the primary base of all i2i training: Planning, Administration, Resources, Learning, Optimization, Relationships.',
    searchMeta:
      'parlor process approach method planning administration resources learning optimization relationships evidence-informed training',
    path: '/program-approach/',
    url: `${SITE}/program-approach/`,
  },
  // Likewise new in v3 and likewise unindexed.
  {
    id: 'manual-spotlight-submission',
    title: 'Community Spotlight Submission',
    slug: 'spotlight-submission',
    summary: 'Nominate an organization to be featured as a Community Spotlight.',
    searchMeta: 'community spotlight submission submit nominate feature form',
    path: '/spotlight-submission/',
    url: `${SITE}/spotlight-submission/`,
  },
  {
    id: 'manual-spotlights',
    // Matches the page's own <h1>. The site is inconsistent about "Cohort
    // Spotlights" vs "Community Spotlight" — the submission form uses the
    // latter — but a search result must say what the page it opens says.
    title: 'Cohort Spotlights',
    slug: 'spotlights',
    summary: 'Organizations featured in the i2i Community Spotlight.',
    searchMeta: 'community cohort spotlights featured organizations',
    path: '/spotlights/',
    url: `${SITE}/spotlights/`,
  },
  {
    id: 'manual-search',
    title: 'Search i2i',
    slug: 'search',
    summary: 'Search i2i',
    searchMeta: 'search seo google bing',
    path: '/search/',
    url: `${SITE}/search/`,
  },
  {
    id: 'manual-contact',
    title: 'Contact i2i',
    slug: 'contact',
    summary: 'Contact the i2i team',
    searchMeta: 'contact email seo social facebook twitter instagram linkedin',
    path: '/contact/',
    url: `${SITE}/contact/`,
  },
  {
    id: 'manual-biographies',
    title: 'Meet the Team',
    slug: 'biographies',
    summary: 'Meet the Team',
    searchMeta: 'meet coaches team bios team capacity building',
    path: '/biographies/',
    url: `${SITE}/biographies/`,
  },
  {
    id: 'manual-announcements',
    title: 'Announcements',
    slug: 'announcements',
    summary: 'i2i news and announcements',
    searchMeta: 'news posts blog',
    path: '/announcements/',
    url: `${SITE}/announcements/`,
  },
  {
    id: 'manual-resources',
    title: 'Resources',
    slug: 'resources',
    summary: 'i2i resources',
    searchMeta:
      'resources overview approach graduations spotlights cohorts training',
    path: '/resources/',
    url: `${SITE}/resources/`,
  },
  {
    id: 'manual-cohorts',
    title: 'The i2i Cohorts',
    slug: 'cohorts',
    summary:
      "Participating organizations will receive training (i.e., webinars, workshops, in-person workshops, in-person consultation, etc.) on various topics to strengthen their organization's infrastructure.",
    searchMeta: 'cohorts graduations spotlights logo training',
    path: '/cohorts/',
    url: `${SITE}/cohorts/`,
  },
];
