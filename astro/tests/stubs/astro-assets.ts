// Test stub for the `astro:assets` virtual module.
//
// `astro:assets` only exists inside Astro's build pipeline, so anything vitest
// imports that reaches src/lib/cmsImage.ts fails to resolve it. vitest.config.ts
// aliases the specifier here.
//
// getImage() is stubbed rather than mocked per-test because the modules under
// test (markdown.ts) care about the *shape* of the result, not real Sharp
// output — running actual image optimization in unit tests would mean network
// calls to the CMS. The returned paths mimic Astro's real /_astro/<name>.webp
// convention so assertions can match on it.

export interface StubImageOptions {
  src: string;
  widths?: number[];
  sizes?: string;
  format?: string;
  quality?: number;
  inferSize?: boolean;
}

export async function getImage(opts: StubImageOptions) {
  const name =
    opts.src.split('/').pop()?.replace(/\.[a-z0-9]+$/i, '') ?? 'image';
  const widths = opts.widths ?? [640];
  const path = (w: number) => `/_astro/${name}.stub-${w}.webp`;

  return {
    src: path(widths[widths.length - 1] ?? 640),
    srcSet: {
      attribute: widths.map((w) => `${path(w)} ${w}w`).join(', '),
      values: widths.map((w) => ({ url: path(w), descriptor: `${w}w` })),
    },
    attributes: { width: 1200, height: 800 },
    options: opts,
    rawOptions: opts,
  };
}
