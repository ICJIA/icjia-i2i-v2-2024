# Reference assets

Original source assets from the live Nuxt site, kept here for reference but
**not served by the Astro build** (they are outside `public/`).

## Why these files are here

- `splash_compressed.svg` (2.1 MB)

  The original homepage banner. Replaced in the Astro build by the smaller
  PNG variants (`splash-revised_compressed.png` and
  `splash-revised_compressed-min.png`) under `astro/public/` because the
  2.1 MB SVG was the LCP bottleneck — it pushed the homepage mobile perf
  score to 76 with a 7.2 s LCP. The PNG fallback got the homepage to 98
  with a 2.5 s LCP.

  Kept on disk in case the team wants to revisit a smaller, hand-optimized
  SVG that captures the original artwork without the file size hit.

## Working with these assets

Anything in this directory is purely informational. To add an asset back to
the live site, copy it into `astro/public/` and reference it from a page
template; Astro's static-build pipeline will fingerprint and serve it.
