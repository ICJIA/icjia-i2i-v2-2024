// Navigation menus, ported verbatim from app/app.config.js so the Astro
// migration keeps the same nav/footer structure as the live Nuxt site.
//
// Trailing slashes on all internal `link` values are required — i2i's
// canonical URLs use trailing slashes (astro.config.ts: trailingSlash:
// 'always'). Bare paths split the same page across two analytics rows.

export interface NavChild {
  title?: string;
  link?: string;
  external?: boolean;
  divider?: boolean;
  section?: string;
  icon?: string;
}

export interface NavItem {
  main: string;
  link?: string;
  external?: boolean;
  background?: string;
  variant?: string;
  elevation?: number;
  color?: string;
  children?: NavChild[];
}

export const navMenu: NavItem[] = [
  {
    main: 'Overview',
    link: '/program-overview/',
  },
  {
    main: 'Resources',
    link: '/resources/',
    children: [
      // Left out of the menu while the list has no current post; back by
      // itself at the first build after one is published
      // (src/lib/archiveManifest.ts).
      { title: 'Announcements', link: '/announcements/' },
      { title: 'Community Spotlight Submission', link: '/spotlight-submission/' },
      {
        title: 'Training & Technical Assistance',
        link: '/training-and-technical-assistance/',
      },
      // Directly under the training entry because PARLOR is the method behind
      // that training. It had no menu entry at all after the v3 rebuild moved
      // it off /program-overview/ onto its own route, which left the page
      // reachable only by typing the URL.
      { title: 'The PARLOR Process', link: '/program-approach/' },
      { title: 'Meet the Team', link: '/biographies/' },
      { divider: true },
      { title: 'The i2i Cohorts', link: '/cohorts/' },
      // The listing, not the 2023 page: that page is the only graduation today
      // and the likeliest thing to be archived, and an archived entry keeps
      // just a notice at its old address. The listing's own title is "Cohort
      // Graduations", so the link says what it opens.
      { title: 'Cohort Graduations', link: '/graduations/' },
    ],
  },
  {
    main: 'Newsletter',
    external: true,
    background: '#ffab05',
    link: 'https://lp.constantcontactpages.com/su/XY9X6Rb',
  },
];

export const footerMenu: NavItem[] = [
  { main: 'Home', link: '/' },
  { main: 'i2i Overview', link: '/program-overview/' },
  { main: 'The i2i Cohorts', link: '/cohorts/' },
  { main: 'Resources', link: '/resources/' },
  { main: 'Meet the Team', link: '/biographies/' },
  { main: 'Announcements', link: '/announcements/' },
  { main: 'Contact', link: '/contact/' },
  { main: 'Archive', link: '/archive/' },
  {
    main: 'Newsletter',
    external: true,
    link: 'https://lp.constantcontactpages.com/su/XY9X6Rb',
  },
];
