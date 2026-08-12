#!/usr/bin/env bash
#
# Stage the publishable subset of docs/v3 for the progress-report Netlify site.
#
# Run by Netlify on every push (see docs/v3/netlify.toml). Regenerates nothing:
# build-report.sh needs pandoc, which is not on the Netlify build image, so the
# .html and .docx are generated locally and committed. This script only selects
# and arranges what is already in the repo.
#
# THIS IS AN ALLOWLIST, NOT A COPY OF THIS DIRECTORY. The docs site is public
# and unauthenticated. docs/v3 also holds:
#
#   MERGE-CHECKLIST.md            staff email addresses, mailer endpoints
#   i2i v3 Website Annotations.docx   7.6 MB of internal design annotations
#   i2i-website-health-check.html     1.2 MB pre-rebuild audit
#   assets/, report.css, *.sh     working files
#
# None of that should be a guessable public URL. Only the progress reports go
# up, and those were checked to contain no email addresses. If a future report
# does, fix the report — do not weaken this list.
set -euo pipefail
cd "$(dirname "$0")"

OUT=_site
rm -rf "$OUT"
mkdir -p "$OUT"

shopt -s nullglob
reports=(i2i-v3-progress-report-v*.html)

if [ ${#reports[@]} -eq 0 ]; then
  echo "error: no i2i-v3-progress-report-v*.html in $(pwd)" >&2
  echo "       the site would deploy empty; failing instead." >&2
  exit 1
fi

cp "${reports[@]}" "$OUT/"

# Word copies alongside, for anyone who would rather forward a document.
docx=(i2i-v3-progress-report-v*.docx)
[ ${#docx[@]} -gt 0 ] && cp "${docx[@]}" "$OUT/"

# In practice there is one report: the version is frozen at v1.1 and it is
# updated in place, because the site address is what identifies it now, not the
# filename. The glob and the sort stay anyway — if a second file ever does
# appear, the site must not quietly serve whichever one the shell listed first.
# sort -V, not plain sort: plain sort puts v1.9 above v1.10.
latest=$(printf '%s\n' "${reports[@]}" | sort -V | tail -1)
cp "$latest" "$OUT/index.html"

# Belt and braces with the X-Robots-Tag header in netlify.toml. These are
# internal working documents; they should not surface in a search for "i2i".
printf 'User-agent: *\nDisallow: /\n' > "$OUT/robots.txt"

echo "staged ${#reports[@]} report(s) + ${#docx[@]} docx; / -> $latest"
