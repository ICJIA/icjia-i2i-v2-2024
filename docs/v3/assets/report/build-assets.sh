#!/usr/bin/env bash
#
# Render the report's SVG graphics to PNG.
#
# The progress report ships as .docx as well as .html, and Word will not take an
# SVG, so pandoc gets PNGs. Run this after editing either .svg, then rebuild the
# report with ../build-report.sh.
#
# Deliberately NOT wired into build-report.sh: that script must run anywhere
# pandoc is installed, and rsvg-convert is a separate dependency. The PNGs are
# committed, so a rebuild does not need it.
#
#   brew install librsvg     # provides rsvg-convert
set -euo pipefail
cd "$(dirname "$0")"

command -v rsvg-convert >/dev/null || {
  echo "error: rsvg-convert not found — brew install librsvg" >&2
  exit 1
}

for svg in preview-banner.svg preview-strip.svg site-live.svg site-draft.svg what-moves-the-numbers.svg; do
  png="${svg%.svg}.png"
  rsvg-convert "$svg" -o "$png"
  echo "  $png  $(du -h "$png" | cut -f1)"
done

echo "Done. Rebuild the report so the new images are embedded."
