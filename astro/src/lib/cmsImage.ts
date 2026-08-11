// src/lib/cmsImage.ts
//
// Optimizes Strapi-hosted images with Astro's built-in Sharp pipeline.
//
// Why: Strapi serves uploads as raw JPEG/PNG at their original size. On detail
// pages with several images that added up — the audit flagged 2-3 MB of
// unoptimized bytes on some spotlight pages.
//
// This used to build /.netlify/images?url=… URLs and let Netlify's Image CDN
// transform on demand at the edge. That endpoint only exists on a deployed
// Netlify site, so CMS images 404'd under `astro preview` and no local build
// could be verified end to end. Now `getImage()` downloads and transforms each
// image at build time, emitting hashed same-origin files under /_astro/.
//
// Consequences of the switch:
//   + works identically in dev, preview, and production
//   + assets are same-origin and immutable-cacheable (see the /_astro/ rule
//     in netlify.toml), so `img-src 'self'` covers them
//   - builds download and process every CMS image, so they take longer and
//     require Strapi to be reachable
//
// The Strapi origin must be listed in `image.domains` in astro.config.ts or
// getImage() throws for these URLs.

import { getImage } from 'astro:assets';

export interface CmsImageOptions {
  /** Pixel widths for srcset variants. Defaults to [640, 960, 1280]. */
  widths?: number[];
  /** `sizes` attribute for the browser variant picker. Defaults to "100vw". */
  sizes?: string;
  /** WebP quality 1-100. Defaults to 82 (visually-lossless-ish). */
  quality?: number;
  /** Output format. Defaults to webp. */
  format?: 'webp' | 'avif' | 'jpg' | 'png';
}

export interface CmsImageAttrs {
  src: string;
  /** Empty string when no srcset could be generated. */
  srcset: string;
  sizes: string;
  /** Intrinsic dimensions Sharp read from the source, for CLS reservation. */
  width?: number;
  height?: number;
}

/**
 * Returns `src`, `srcset`, `sizes`, and intrinsic dimensions for a
 * Strapi-hosted image, optimized to WebP at build time. Falsy `url` returns
 * empty strings so callers can use the result directly as element attrs.
 *
 * Async because Sharp has to fetch and inspect the remote file.
 */
export async function getCmsImage(
  url: string | undefined | null,
  opts: CmsImageOptions = {},
): Promise<CmsImageAttrs> {
  const widths = opts.widths ?? [640, 960, 1280];
  const sizes = opts.sizes ?? '100vw';
  const quality = opts.quality ?? 82;
  const format = opts.format ?? 'webp';

  if (!url) return { src: '', srcset: '', sizes };

  // Root-relative paths are files in public/, not remote CMS uploads. getImage()
  // only handles configured remote origins and bundled assets, so passing one
  // here would throw and fall into the catch below — logging a warning per
  // occurrence for something that is working exactly as intended.
  if (!/^https?:\/\//i.test(url)) {
    return { src: url, srcset: '', sizes };
  }

  try {
    const img = await getImage({
      src: url,
      // Sharp reads the real dimensions off the downloaded file. Without this
      // we would have to trust the width/height the caller passed for layout,
      // which are CLS reservations and not always the true aspect ratio —
      // handing those to Sharp would distort the output.
      inferSize: true,
      widths: [...widths].sort((a, b) => a - b),
      sizes,
      format,
      quality,
    });

    return {
      src: img.src,
      srcset: img.srcSet?.attribute ?? '',
      sizes,
      width: typeof img.attributes['width'] === 'number' ? img.attributes['width'] : undefined,
      height: typeof img.attributes['height'] === 'number' ? img.attributes['height'] : undefined,
    };
  } catch (err) {
    // A single unreachable or corrupt CMS image should degrade to the raw
    // remote URL rather than fail the whole build. Logged so it is visible in
    // Netlify's deploy output instead of silently shipping an unoptimized file.
    console.warn(
      `[cmsImage] could not optimize ${url} — falling back to the remote URL:`,
      err instanceof Error ? err.message : err,
    );
    return { src: url, srcset: '', sizes };
  }
}

/**
 * Detects whether a URL points at the Strapi CMS (so callers can decide
 * whether to route it through `getCmsImage`). Useful in markdown
 * post-processing where img src may be CMS, local, or third-party.
 */
const CMS_HOSTS = [
  'i2i.icjia-api.cloud',
  // Add other CMS / asset hosts here if introduced — and to `image.domains`
  // in astro.config.ts, or getImage() will reject them.
];

export function isCmsUrl(url: string | undefined | null): boolean {
  if (!url) return false;
  try {
    const u = new URL(url, 'https://i2i.illinois.gov');
    return CMS_HOSTS.includes(u.host);
  } catch {
    return false;
  }
}
