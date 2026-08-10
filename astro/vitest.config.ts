import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('./src', import.meta.url)),
      // `astro:assets` is a virtual module that only exists inside Astro's
      // build. src/lib/cmsImage.ts imports getImage() from it, so any unit
      // test reaching that module fails to resolve without this stub.
      'astro:assets': fileURLToPath(
        new URL('./tests/stubs/astro-assets.ts', import.meta.url),
      ),
    },
  },
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
  },
});
