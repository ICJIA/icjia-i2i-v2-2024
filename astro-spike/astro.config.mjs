import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Static spike for Lighthouse mobile-perf comparison vs Nuxt /biographies.
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'auto',
  },
  integrations: [tailwind({ applyBaseStyles: true })],
});
