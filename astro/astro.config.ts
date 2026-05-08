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
    inlineStylesheets: 'auto',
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
