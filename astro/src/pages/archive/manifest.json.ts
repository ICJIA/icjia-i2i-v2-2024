// /archive/manifest.json — the archived entries and the addresses they
// vacated, plus list pages vacated because everything on them is archived
// (src/lib/archiveManifest.ts). Read by the sitemap filter in astro.config.ts
// (a placeholder page is noindex, so it must not be advertised) and by the
// build tests. Under /archive/, so netlify.toml's noindex header covers it.
import type { APIRoute } from 'astro';
import { archiveManifest } from '~/lib/archiveManifest';

export const GET: APIRoute = async () =>
  new Response(JSON.stringify(await archiveManifest(), null, 1), {
    headers: { 'Content-Type': 'application/json' },
  });
