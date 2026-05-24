// src/lib/cmsImage.ts
//
// Builds Netlify Image CDN URLs for Strapi-hosted images.
//
// Why: Strapi serves uploads as raw JPEG/PNG at their original size. On
// detail pages with multiple images, that adds up — the audit flagged
// 2-3 MB of unoptimized image bytes on some spotlight pages. Netlify's
// built-in /.netlify/images endpoint returns WebP variants on-the-fly
// (cached at the CDN edge), shrinking those payloads by ~80 %.
//
// Behavior by env:
//   - PROD build (`astro build`): emits /.netlify/images?url=…&w=…&fm=webp
//     URLs. Netlify proxies, transforms once, caches at the edge.
//   - dev (`astro dev`): passes through the original Strapi URL so images
//     still load locally (the /.netlify/images endpoint only runs on
//     deployed Netlify sites).
//   - `astro preview`: PROD is true, so this returns CDN URLs that will
//     404 locally — expected, just test on the branch deploy.
//
// CSP: the emitted /.netlify/images URLs are same-origin (start with /),
// so `img-src 'self'` already covers them — no netlify.toml change needed.

const NETLIFY_IMAGE_ENDPOINT = '/.netlify/images';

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
  /** Empty string if no srcset (dev mode or single width). */
  srcset: string;
  sizes: string;
}

/**
 * Returns `src`, `srcset`, and `sizes` for a Strapi-hosted image, routed
 * through Netlify's Image CDN in production builds. Falsy `url` returns
 * empty strings so callers can use the result safely as JSX attrs.
 */
export function getCmsImage(
  url: string | undefined | null,
  opts: CmsImageOptions = {},
): CmsImageAttrs {
  const widths = opts.widths ?? [640, 960, 1280];
  const sizes = opts.sizes ?? '100vw';
  const quality = opts.quality ?? 82;
  const format = opts.format ?? 'webp';

  if (!url) return { src: '', srcset: '', sizes };

  // Dev mode: Netlify CDN doesn't run locally — pass the original through.
  if (!import.meta.env.PROD) {
    return { src: url, srcset: '', sizes };
  }

  const enc = encodeURIComponent(url);
  const buildVariant = (w: number) =>
    `${NETLIFY_IMAGE_ENDPOINT}?url=${enc}&w=${w}&fm=${format}&q=${quality}`;

  const sorted = [...widths].sort((a, b) => a - b);
  const largest = sorted[sorted.length - 1] ?? 1280;
  return {
    src: buildVariant(largest),
    srcset: sorted.map((w) => `${buildVariant(w)} ${w}w`).join(', '),
    sizes,
  };
}

/**
 * Detects whether a URL points at the Strapi CMS (so callers can decide
 * whether to route it through `getCmsImage`). Useful in markdown
 * post-processing where img src may be CMS, local, or third-party.
 */
const CMS_HOSTS = [
  'i2i.icjia-api.cloud',
  // Add other CMS / asset hosts here if introduced.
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
