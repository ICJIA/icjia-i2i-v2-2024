// Manual pages — port of creators/createManualPages.js.
//
// These are sitemap/search-index entries for routes that aren't backed by a
// Strapi CMS entry but are still real pages on the site.
// (Used by buildSearchIndex.ts to round out the search index.)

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
  {
    id: 'manual-graduations',
    title: 'Graduations',
    slug: 'graduations',
    summary: 'I2I Graduations',
    searchMeta: 'graduations cohorts inaugural',
    path: '/graduations',
    url: `${SITE}/graduations`,
  },
  {
    id: 'manual-program-overview',
    title: 'Program Overview and History',
    slug: 'program-overview',
    summary: 'Program Overview and History',
    searchMeta: 'overview history approach parlor',
    path: '/program-overview',
    url: `${SITE}/program-overview`,
  },
  {
    id: 'manual-search',
    title: 'Search I2I',
    slug: 'search',
    summary: 'Search I2I',
    searchMeta: 'search seo google bing',
    path: '/search',
    url: `${SITE}/search`,
  },
  {
    id: 'manual-translate',
    title: 'Translate',
    slug: 'translate',
    summary: 'Translate I2I',
    searchMeta: 'translate google',
    path: '/translate',
    url: `${SITE}/translate`,
  },
  {
    id: 'manual-contact',
    title: 'Contact',
    slug: 'contact',
    summary: 'Contact I2I',
    searchMeta: 'contact email seo social facebook twitter instagram linkedin',
    path: '/contact',
    url: `${SITE}/contact`,
  },
  {
    id: 'manual-biographies',
    title: 'Meet the Team',
    slug: 'biographies',
    summary: 'Meet the Team',
    searchMeta: 'meet coaches team bios team capacity building',
    path: '/biographies',
    url: `${SITE}/biographies`,
  },
  {
    id: 'manual-announcements',
    title: 'Special Announcements',
    slug: 'announcements',
    summary: 'I2I News & Announcements',
    searchMeta: 'news posts blog',
    path: '/announcements',
    url: `${SITE}/announcements`,
  },
  {
    id: 'manual-resources',
    title: 'Resources',
    slug: 'resources',
    summary: 'I2I Resources',
    searchMeta:
      'resources overview approach graduations spotlights cohorts training',
    path: '/resources',
    url: `${SITE}/resources`,
  },
  {
    id: 'manual-cohorts',
    title: 'Cohorts',
    slug: 'cohorts',
    summary:
      "Participating organizations will receive training (i.e., webinars, workshops, in-person workshops, in-person consultation, etc.) on various topics to strengthen their organization's infrastructure.",
    searchMeta: 'cohorts graduations spotlights logo training',
    path: '/cohorts',
    url: `${SITE}/cohorts`,
  },
];
