// Cohort rosters for /cohorts/.
//
// This is the single place to update as content arrives. Give an organization
// a `logo` (and ideally a `url`) and it stops being counted as a gap on the
// page — no other file needs touching.
//
// Data model note: several organizations appear in MORE THAN ONE cohort
// (A&L Youth and Family Services, And Rise Women Inc, Box United, Chicago
// Cultural Performing Arts & Media Alliance, House of Hope Foundation, Kidz
// Express are all in both II and III). They are therefore listed per cohort as
// *memberships*, and `uniqueOrgs()` de-duplicates by name for counting — so a
// logo supplied once is only ever requested once.
//
// Source: docs/v3/"i2i v3 Website Annotations.docx", the "2023 Inaugural
// Cohort" revamp mockup. Cohort I names and logos come from the live site.

import type { ImageMetadata } from 'astro';

import imageChmbt from '~/assets/logos/image-chmbt.png';
import imageEquiticity from '~/assets/logos/image-equiticity.jpg';
import imageMeoc2 from '~/assets/logos/image-meoc2.jpg';
import imageNationYouth from '~/assets/logos/image-nation-youth-art-movement.jpg';
import imagePublicNarrative from '~/assets/logos/image-public-narrative.png';
import imageRetInK from '~/assets/logos/image-ret-in-k.png';
import imageTBCC2 from '~/assets/logos/image-TBCC2.jpg';
import imageUrbanMaleNetwork from '~/assets/logos/image-urban-male-network.png';
import imageVisionOfRestoration from '~/assets/logos/image-vision-of-restoration.png';

export interface CohortOrg {
  name: string;
  /** Present once a logo has been supplied. Absent = counted as a gap. */
  logo?: ImageMetadata;
  /** The organization's own website. Absent = counted as a gap. */
  url?: string;
  /** Slug of an existing /spotlights/ detail page, if one exists. */
  spotlight?: string;
}

export interface Cohort {
  id: string;
  title: string;
  /** Shown under the heading when the accordion panel is open. */
  note?: string;
  orgs: CohortOrg[];
  /** Renders as a placeholder panel with no roster. */
  comingSoon?: boolean;
  /**
   * True when the roster itself is known to be partial, as opposed to merely
   * missing logos — a different and more serious gap.
   */
  rosterIncomplete?: string;
}

export const cohorts: Cohort[] = [
  {
    id: 'cohort-1',
    title: 'Cohort I — Inaugural Cohort',
    note: 'The first i2i cohort. Several of these organizations have full spotlight profiles.',
    orgs: [
      { name: 'CHM Bible Theatre Productions, Inc.', logo: imageChmbt, spotlight: 'chm-bible-theatre-productions' },
      { name: 'Equiticity', logo: imageEquiticity, spotlight: 'equiticity' },
      { name: 'Metro East Organizing Coalition (MEOC)', logo: imageMeoc2, spotlight: 'metro-east-organizing-coalition' },
      { name: 'National Youth Art Movement', logo: imageNationYouth },
      { name: 'Public Narrative', logo: imagePublicNarrative, spotlight: 'public-narrative' },
      { name: 'Reassemble Education & Training Inc (RETINC)', logo: imageRetInK, spotlight: 'reassemble-education-and-training' },
      { name: 'True Believers', logo: imageTBCC2, spotlight: 'true-believers-community-connections' },
      { name: 'Urban Male Network', logo: imageUrbanMaleNetwork, spotlight: 'urban-male-network' },
      { name: 'Vision of Restoration', logo: imageVisionOfRestoration, spotlight: 'vision-of-restoration' },
    ],
  },
  {
    id: 'cohort-2',
    title: 'Cohort II',
    orgs: [
      { name: 'A&L Youth and Family Services' },
      { name: 'A House in Austin' },
      { name: 'And Rise Women Inc' },
      { name: 'Box United' },
      { name: 'Bridging the Gap Communal Living' },
      { name: 'Chicago Cultural Performing Arts & Media Alliance' },
      { name: 'Darren B. Easterling Center for Restorative Practices' },
      { name: 'Free Root Operation' },
      { name: 'Healing to Action' },
      { name: 'House of Hope Foundation' },
      { name: 'Jehovah Jireh Ministry' },
      { name: 'Kidz Express' },
      { name: 'Light of Loving Kindness' },
      { name: "Lion's Pride Mentoring, Inc." },
      { name: 'One Solution Global' },
      { name: 'Parenting for Nonviolence (P4NV)' },
      { name: 'Sunrise Community Empowerment' },
      { name: 'TA98' },
      { name: 'Woods Foundation' },
    ],
  },
  {
    id: 'cohort-3',
    title: 'Cohort III',
    // The source mockup lists these alphabetically and stops at "One for One",
    // with nothing from P-Z. That reads as a truncated mockup rather than a
    // cohort that genuinely ends mid-alphabet, so the page says so out loud
    // instead of presenting 21 as the final roster.
    rosterIncomplete:
      'This list is taken from the design mockup, which runs alphabetically and stops at “One for One” — nothing from P through Z. The roster is very likely incomplete and needs confirming against i2i’s records.',
    orgs: [
      { name: 'A&L Youth and Family Services' },
      { name: 'Alternatives' },
      { name: 'And Rise Women Inc' },
      { name: 'Bella Ease' },
      { name: 'Bethel New Life' },
      { name: 'Box United' },
      { name: 'Chicago Cultural Performing Arts & Media Alliance' },
      { name: 'Dream Big Center' },
      { name: 'Free Lunch Academy' },
      { name: 'Greater Roseland Chamber of Commerce' },
      { name: 'House of Hope Foundation' },
      { name: 'House of Mercy and Grace' },
      { name: 'Just Because Mentoring Services NFP' },
      { name: 'K-Fact' },
      { name: 'Kidz Express' },
      { name: 'Light of Zion Ministries' },
      { name: 'Moran Center for Youth Advocacy' },
      { name: 'My Block My Hood My City' },
      { name: 'New Eclipse Community Alliance' },
      { name: 'No Saints Left Behind' },
      { name: 'One for One' },
    ],
  },
  {
    id: 'cohort-4',
    title: 'Cohort IV — Coming Soon',
    note: 'The next i2i cohort has not been announced yet.',
    comingSoon: true,
    orgs: [],
  },
];

/** Every distinct organization across all cohorts, de-duplicated by name. */
export function uniqueOrgs(list: Cohort[] = cohorts): CohortOrg[] {
  const seen = new Map<string, CohortOrg>();
  for (const cohort of list) {
    for (const org of cohort.orgs) {
      // Keep the richest record if the same org appears more than once.
      const existing = seen.get(org.name);
      if (!existing || (!existing.logo && org.logo)) seen.set(org.name, org);
    }
  }
  return [...seen.values()];
}

export interface CohortGaps {
  /** Distinct organizations named across all cohorts. */
  totalOrgs: number;
  /** Distinct organizations with a logo supplied. */
  withLogo: number;
  /** Distinct organizations still needing a logo. */
  missingLogo: number;
  /**
   * Distinct organizations with neither a website URL nor a spotlight
   * profile — i.e. a visitor has no way to learn more about them.
   */
  missingUrl: number;
  /** Cohorts whose roster itself is known to be partial. */
  incompleteRosters: string[];
}

export function cohortGaps(list: Cohort[] = cohorts): CohortGaps {
  const orgs = uniqueOrgs(list);
  return {
    totalOrgs: orgs.length,
    withLogo: orgs.filter((o) => o.logo).length,
    missingLogo: orgs.filter((o) => !o.logo).length,
    missingUrl: orgs.filter((o) => !o.url && !o.spotlight).length,
    incompleteRosters: list.filter((c) => c.rosterIncomplete).map((c) => c.title),
  };
}
