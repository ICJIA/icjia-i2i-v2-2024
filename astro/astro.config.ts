import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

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
