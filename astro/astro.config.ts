import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import searchFullText from './src/integrations/searchFullText';

// Static-first, zero-JS build for i2i.illinois.gov — Astro 6.3.x.
//
// `@astrojs/sitemap` auto-generates /sitemap-index.xml + /sitemap-0.xml from
// the routes Astro emits, replacing creators/createSitemap.mjs.
//
// Tailwind 4 uses the first-party Vite plugin (the legacy @astrojs/tailwind
// integration is for Tailwind 3 only).
//
// No UI-framework integrations: per the migration brief, this site stays
// pure server-rendered HTML. If interactive islands are needed later, add
// `@astrojs/vue` (or react/svelte/etc) to deps and to the integrations array.
export default defineConfig({
  site: 'https://i2i.illinois.gov',
  output: 'static',
  trailingSlash: 'always',
  build: {
    // 'always' (was 'auto'): inline the bundled CSS into each page's <head>
    // instead of shipping it as a separate render-blocking file. The homepage
    // stylesheet is ~58 KB (~10 KB brotli) and exceeds the 'auto' inline
    // threshold, so it loaded as a blocking request that delayed the mobile
    // LCP to ~2.1 s and held Lighthouse mobile Performance at 99. Inlining
    // removes that round-trip so the above-the-fold splash paints sooner.
    // Tradeoff: the CSS is repeated in every page's HTML (no cross-page cache);
    // acceptable for a small static site optimized for first paint.
    inlineStylesheets: 'always',
  },
  image: {
    // Authorize the Strapi origin so Astro's built-in Sharp pipeline may
    // download and optimize CMS images at build time. Replaces the Netlify
    // Image CDN (/.netlify/images), which transformed on demand at the edge.
    //
    // Why the switch: the CDN endpoint only exists on deployed Netlify sites,
    // so CMS images 404'd in `astro preview` and local builds could never be
    // verified. Build-time Sharp emits hashed, same-origin /_astro/*.webp
    // files instead, which are immutable-cacheable and let img-src drop the
    // remote origin entirely.
    //
    // Tradeoff, deliberately accepted: every build now downloads and processes
    // ~98 CMS images, so builds are slower and depend on Strapi being
    // reachable. Content changes already require a rebuild on this static
    // site, so nothing is lost in freshness.
    //
    // `domains` (exact hosts, no wildcards) rather than `remotePatterns` —
    // there is exactly one CMS origin and an exact match is the tighter rule.
    domains: ['i2i.icjia-api.cloud'],
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) =>
        // Mirrors the Nuxt pipeline's hideFromSitemap exclusions.
        !page.includes('/sandbox') &&
        !page.includes('/email') &&
        !page.includes('/translate') &&
        !page.includes('/404'),
      changefreq: 'weekly',
      priority: 0.5,
    }),
    // Must run after sitemap only in the sense that both are build:done hooks;
    // they touch different files. See the integration for why site search
    // needs a post-build pass at all.
    searchFullText(),
  ],
  env: {
    schema: {
      PUBLIC_API_BASE_URL: envField.string({
        context: 'client',
        access: 'public',
        default: 'https://i2i.icjia-api.cloud',
      }),
      PUBLIC_BASE_URL: envField.string({
        context: 'client',
        access: 'public',
        default: 'https://i2i.illinois.gov',
      }),
    },
  },
});
