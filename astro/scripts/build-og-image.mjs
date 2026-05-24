// scripts/build-og-image.mjs
// Generates the OpenGraph image at public/og-template.png from an SVG
// background composited with the real i2i logo. Output is 1200x630
// (the standard OG dimensions Twitter, Facebook, LinkedIn, Slack,
// Discord, etc. all expect).
//
// Design: dark-mode, modern, brand-blue-glow, real logo (not an SVG
// approximation). Re-run any time the site name, tagline, brand
// colors, or logo file change.
//
//   pnpm build:og

import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '..', 'public', 'og-template.png');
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

const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, '
  + '"Helvetica Neue", Arial, sans-serif';

// ----------------------------------------------------------------------
// 1) Background SVG (no logo placeholder — logo is composited next).
// ----------------------------------------------------------------------
const bgSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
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

  <!-- Soft halo behind where the logo will land (composited next) -->
  <circle cx="240" cy="315" r="190" fill="url(#blueGlow)" opacity="0.6"/>

  <!-- Title block (right of the logo). Uses SVG textLength +
       lengthAdjust="spacingAndGlyphs" to force-fit the title into a
       known 720 px width regardless of which sans-serif fallback the
       host renderer picks up — previously the 'E' in INNOVATE could
       clip the right edge depending on font metrics. -->
  <text
    x="410" y="300"
    font-family='${FONT}'
    font-weight="900"
    font-size="64"
    fill="${C.white}"
    letter-spacing="-1"
    textLength="720"
    lengthAdjust="spacingAndGlyphs"
  >INSTITUTE 2 INNOVATE</text>

  <text
    x="410" y="360"
    font-family='${FONT}'
    font-weight="400"
    font-size="30"
    fill="${C.soft}"
  >Capacity-building hub for Illinois</text>
  <text
    x="410" y="402"
    font-family='${FONT}'
    font-weight="400"
    font-size="30"
    fill="${C.soft}"
  >community-based organizations</text>

  <!-- Thin accent rule above the footer line -->
  <rect x="410" y="445" width="80" height="3" fill="${C.glowBlue}" opacity="0.85"/>

  <!-- URL footer (left) -->
  <text
    x="410" y="490"
    font-family='${FONT}'
    font-weight="700"
    font-size="22"
    fill="${C.accent}"
    letter-spacing="2"
  >i2i.illinois.gov</text>

  <!-- ICJIA attribution (right) -->
  <text
    x="${W - 80}" y="585"
    text-anchor="end"
    font-family='${FONT}'
    font-weight="500"
    font-size="18"
    fill="${C.faint}"
  >An Illinois Criminal Justice Information Authority program</text>
</svg>`;

// ----------------------------------------------------------------------
// 2) Prep the logo: trim near-white border (PNG has no alpha so the
//    transparent-looking frame is actually white pixels), then resize
//    to a clean target dimension.
// ----------------------------------------------------------------------
const LOGO_W = 240;  // target width on the 1200x630 canvas

// The source PNG is RGB (no alpha) with a solid-white frame around the
// circular brand mark. Strategy:
//   1. Trim the white border aggressively (threshold 60 catches the
//      anti-aliased ring edge, not just pixel-perfect white).
//   2. Resize to the OG target width.
//   3. Build a circular alpha mask the same size as the trimmed/resized
//      logo, composite it with `dest-in` blend so anything outside the
//      mask becomes transparent. That kills any residual white square
//      and gives a clean round logo for the dark-mode background.
const logoTrimmed = await sharp(LOGO_SRC)
  .trim({ threshold: 60 })
  .resize(LOGO_W, null, { fit: 'inside' })
  .toBuffer();
const trimmedMeta = await sharp(logoTrimmed).metadata();
const TW = trimmedMeta.width ?? LOGO_W;
const TH = trimmedMeta.height ?? LOGO_W;

const maskSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}">`
  + `<circle cx="${TW / 2}" cy="${TH / 2}" r="${Math.min(TW, TH) / 2}" fill="#fff"/>`
  + '</svg>';

const logo = await sharp(logoTrimmed)
  .ensureAlpha()
  .composite([{ input: Buffer.from(maskSvg), blend: 'dest-in' }])
  .png()
  .toBuffer();
const logoMeta = await sharp(logo).metadata();

// Center the logo vertically around y=315 (the same point the halo is
// centered on) and place it ~120 px in from the left edge.
const LOGO_LEFT = 120;
const LOGO_TOP  = Math.round(315 - (logoMeta.height ?? LOGO_W) / 2);

// ----------------------------------------------------------------------
// 3) Composite: SVG background -> logo on top -> PNG out.
// ----------------------------------------------------------------------
await sharp(Buffer.from(bgSvg))
  .composite([{ input: logo, top: LOGO_TOP, left: LOGO_LEFT }])
  .png({ compressionLevel: 9 })
  .toFile(OUT);

const stat = await fs.stat(OUT);
console.log(
  `build-og-image: wrote ${path.relative(path.resolve(__dirname, '..'), OUT)} `
  + `(${(stat.size / 1024).toFixed(1)} KB, ${W}x${H})`,
);
console.log(
  '  Logo: trimmed + resized to '
  + `${logoMeta.width ?? LOGO_W}x${logoMeta.height ?? '?'}, placed at `
  + `(left=${LOGO_LEFT}, top=${LOGO_TOP})`,
);
console.log('  Verify: open the file, or run a social-preview check at e.g. https://www.opengraph.xyz/');
