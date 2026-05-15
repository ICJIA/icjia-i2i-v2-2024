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
      { title: 'Special Announcements', link: '/announcements/' },
      {
        title: 'Training & Technical Assistance',
        link: '/training-and-technical-assistance/',
      },
      { title: 'Meet the Team', link: '/biographies/' },
      { title: 'Grant Opportunities', link: '/grant-opportunities/' },
      { divider: true },
      { title: '2023 Inaugural cohort', link: '/cohorts/' },
      { title: '2023 I2I Graduation', link: '/graduations/2023-i2i-graduation/' },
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
  { main: 'Program Overview', link: '/program-overview/' },
  { main: 'Inaugural Cohort', link: '/cohorts/' },
  { main: 'Resources', link: '/resources/' },
  { main: 'Meet the Team', link: '/biographies/' },
  { main: 'Special Announcements', link: '/announcements/' },
  { main: 'Contact', link: '/contact/' },
  {
    main: 'Newsletter',
    external: true,
    link: 'https://lp.constantcontactpages.com/su/XY9X6Rb',
  },
];
