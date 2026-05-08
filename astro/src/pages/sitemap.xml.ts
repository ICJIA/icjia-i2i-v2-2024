// /sitemap.xml — alias for /sitemap-index.xml.
//
// @astrojs/sitemap emits its index at /sitemap-index.xml by convention, but
// many tools and search-console UIs default to /sitemap.xml. This route
// emits a sitemapindex pointing at the same sitemap-0.xml file, so both
// /sitemap.xml and /sitemap-index.xml resolve to a valid sitemap.

import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL('https://i2i.illinois.gov')).toString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${base}sitemap-0.xml</loc></sitemap>
</sitemapindex>`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
