// scripts/build-og-image.mjs
// Generates the OpenGraph image from an SVG master.
//
// Flow:
//   1. Trim + circular-mask the real i2i logo (PNG -> base64 data URI)
//   2. Compose a full SVG that embeds the logo as <image href="data:...">.
//      This SVG is the master — it renders identically in any browser,
//      Inkscape, or librsvg, with no extra steps. Saved to
//      public/og-template.svg.
//   3. Rasterize that exact SVG to PNG via Sharp, saved alongside as
//      public/og-template.png (1200x630 — the OG dimensions Twitter /
//      Facebook / LinkedIn / Slack / Discord all expect).
//
// Re-run any time the site name, tagline, brand colors, or logo file
// change:
//
//   pnpm build:og

import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');
const OUT_SVG = path.join(PUBLIC_DIR, 'og-template.svg');
const OUT_PNG = path.join(PUBLIC_DIR, 'og-template.png');
const LOGO_SRC = path.resolve(__dirname, '..', 'src', 'assets', 'i2iSmallFB.png');

const W = 1200;
const H = 630;

// Modern dark-mode palette — deeper / cooler than the brand-blue used on
// the live site, but the live site's brand-orange and brand-yellow show
// through via the logo and the warm-glow accent.
const C = {
  bgTop:     '#0a0f1e',
  bgBottom:  '#11172e',
  glowBlue:  '#3b82f6',  // modern saturated blue, sits well on dark
  glowWarm:  '#f59e0b',  // amber, echoes the orange logo ring
  white:     '#ffffff',
  soft:      'rgba(255, 255, 255, 0.72)',
  faint:     'rgba(255, 255, 255, 0.42)',
  accent:    '#60a5fa',  // brighter blue for the URL line
  grid:      'rgba(255, 255, 255, 0.04)',
};

const FONT = '-apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, '
  + '&quot;Helvetica Neue&quot;, Arial, sans-serif';

// ----------------------------------------------------------------------
// 1) Prep the logo so it can be embedded directly in the SVG master.
//
// Source PNG is 200x204 RGB (no alpha) with a solid-white frame. Steps:
//   a) Trim the white border (threshold 60 catches anti-aliased ring
//      edges, not just pixel-perfect white).
//   b) Resize to LOGO_W.
//   c) Composite a circular alpha mask so anything outside the circle
//      becomes transparent — drops the residual white square.
//   d) base64-encode the result for the SVG <image href="data:...">.
// ----------------------------------------------------------------------
const LOGO_W = 240;

const logoTrimmed = await sharp(LOGO_SRC)
  .trim({ threshold: 60 })
  .resize(LOGO_W, null, { fit: 'inside' })
  .toBuffer();
const trimmedMeta = await sharp(logoTrimmed).metadata();
const LW = trimmedMeta.width ?? LOGO_W;
const LH = trimmedMeta.height ?? LOGO_W;

const maskSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${LW}" height="${LH}">`
  + `<circle cx="${LW / 2}" cy="${LH / 2}" r="${Math.min(LW, LH) / 2}" fill="#fff"/>`
  + '</svg>';

const logoMaskedPng = await sharp(logoTrimmed)
  .ensureAlpha()
  .composite([{ input: Buffer.from(maskSvg), blend: 'dest-in' }])
  .png({ compressionLevel: 9 })
  .toBuffer();

const logoDataUri = `data:image/png;base64,${logoMaskedPng.toString('base64')}`;

// Center the logo vertically around y=315 and place it 120 px from the
// left edge — same anchor the halo gradient is centered on.
const LOGO_LEFT = 120;
const LOGO_TOP  = Math.round(315 - LH / 2);

// ----------------------------------------------------------------------
// 2) SVG master — single source of truth for the OG image.
// ----------------------------------------------------------------------
const masterSvg = `<?xml version="1.0" encoding="UTF-8"?>
<!--
  i2i.illinois.gov OpenGraph image — MASTER SOURCE.

  Edit this template via astro/scripts/build-og-image.mjs and re-run
  'pnpm build:og' to regenerate both this SVG and the sibling PNG.
  The PNG (og-template.png) is what social crawlers fetch; this SVG
  is kept so the OG can be edited / re-rendered without going back to
  a Figma / Photoshop source.

  Logo is embedded as a base64 PNG so the SVG renders standalone in any
  viewer with no external file references.
-->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
     width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="${C.bgTop}"/>
      <stop offset="100%" stop-color="${C.bgBottom}"/>
    </linearGradient>
    <radialGradient id="blueGlow" cx="0.22" cy="0.4" r="0.5">
      <stop offset="0%"   stop-color="${C.glowBlue}" stop-opacity="0.45"/>
      <stop offset="60%"  stop-color="${C.glowBlue}" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="${C.glowBlue}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="warmGlow" cx="0.92" cy="0.95" r="0.42">
      <stop offset="0%"   stop-color="${C.glowWarm}" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="${C.glowWarm}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Layered dark background with two accent glows -->
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#blueGlow)"/>
  <rect width="${W}" height="${H}" fill="url(#warmGlow)"/>

  <!-- Subtle horizontal grid lines for depth (very low opacity) -->
  <g stroke="${C.grid}" stroke-width="1">
    <line x1="0" y1="158" x2="${W}" y2="158"/>
    <line x1="0" y1="472" x2="${W}" y2="472"/>
  </g>

  <!-- Soft halo behind the logo -->
  <circle cx="240" cy="315" r="190" fill="url(#blueGlow)" opacity="0.6"/>

  <!-- Logo (base64-embedded PNG of the trimmed, circular-masked brand mark) -->
  <image href="${logoDataUri}" x="${LOGO_LEFT}" y="${LOGO_TOP}" width="${LW}" height="${LH}"/>

  <!-- Title block (right of the logo). Uses SVG textLength +
       lengthAdjust="spacingAndGlyphs" to force-fit the title into a
       known 720 px width regardless of which sans-serif fallback the
       host renderer picks up — otherwise the 'E' in INNOVATE can
       clip the right edge depending on font metrics. -->
  <text
    x="410" y="300"
    font-family="${FONT}"
    font-weight="900"
    font-size="64"
    fill="${C.white}"
    letter-spacing="-1"
    textLength="720"
    lengthAdjust="spacingAndGlyphs"
  >INSTITUTE 2 INNOVATE</text>

  <text
    x="410" y="360"
    font-family="${FONT}"
    font-weight="400"
    font-size="30"
    fill="${C.soft}"
  >Capacity-building hub for Illinois</text>
  <text
    x="410" y="402"
    font-family="${FONT}"
    font-weight="400"
    font-size="30"
    fill="${C.soft}"
  >community-based organizations</text>

  <!-- Thin accent rule above the footer line -->
  <rect x="410" y="445" width="80" height="3" fill="${C.glowBlue}" opacity="0.85"/>

  <!-- URL footer (left) -->
  <text
    x="410" y="490"
    font-family="${FONT}"
    font-weight="700"
    font-size="22"
    fill="${C.accent}"
    letter-spacing="2"
  >i2i.illinois.gov</text>

  <!-- ICJIA attribution (right) -->
  <text
    x="${W - 80}" y="585"
    text-anchor="end"
    font-family="${FONT}"
    font-weight="500"
    font-size="18"
    fill="${C.faint}"
  >An Illinois Criminal Justice Information Authority program</text>
</svg>
`;

// ----------------------------------------------------------------------
// 3) Write the SVG master AND rasterize to PNG.
// ----------------------------------------------------------------------
await fs.writeFile(OUT_SVG, masterSvg, 'utf8');

await sharp(Buffer.from(masterSvg))
  .png({ compressionLevel: 9 })
  .toFile(OUT_PNG);

const svgStat = await fs.stat(OUT_SVG);
const pngStat = await fs.stat(OUT_PNG);
console.log(
  `build-og-image: wrote ${path.relative(path.resolve(__dirname, '..'), OUT_SVG)} `
  + `(${(svgStat.size / 1024).toFixed(1)} KB)`,
);
console.log(
  `build-og-image: wrote ${path.relative(path.resolve(__dirname, '..'), OUT_PNG)} `
  + `(${(pngStat.size / 1024).toFixed(1)} KB, ${W}x${H})`,
);
console.log(
  `  Logo: trimmed + masked + embedded as base64 (${LW}x${LH}, `
  + `${(logoMaskedPng.length / 1024).toFixed(1)} KB) at `
  + `(left=${LOGO_LEFT}, top=${LOGO_TOP})`,
);
console.log('  Verify: open the SVG in a browser, or paste the deployed PNG URL into https://www.opengraph.xyz/');
