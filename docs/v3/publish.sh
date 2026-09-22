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

# The accessibility audit (Week 8). Its own document because it is long and
# exact — every page, every run, every time — and the progress report links to
# it. Same rules as the report: no email addresses, no internal paths that
# matter, checked before it was written. Built locally by build-audit.sh.
for f in IDS-accessibility-assessment-i2i-v3draft.html IDS-accessibility-assessment-i2i-v3draft.docx; do
  [ -f "$f" ] && cp "$f" "$OUT/"
done

# Machine-readable and LLM-ready companions (Week 8). Each HTML report links to
# its own Markdown source and to a plain-text "LLM-ready" edition that an
# advocate can paste into Claude, ChatGPT or any other model to check the
# claims, plus the audit's raw results as JSON. llms.txt is the index of all of
# it. The screenshot gallery is a separate page so the report itself stays
# small enough to read in one go.
for f in i2i-v3-progress-report-v1.1.md i2i-v3-progress-report-v1.1.llm.md \
         IDS-accessibility-assessment-i2i-v3draft.md IDS-accessibility-assessment-i2i-v3draft.llm.md \
         IDS-accessibility-assessment-i2i-v3draft.json IDS-accessibility-assessment-i2i-v3draft-screens.html \
         llms.txt; do
  [ -f "$f" ] && cp "$f" "$OUT/"
done
if [ -d assets/audit ]; then
  mkdir -p "$OUT/assets/audit"
  cp -R assets/audit/. "$OUT/assets/audit/"
fi
if [ -d assets/report ]; then
  mkdir -p "$OUT/assets/report"
  cp assets/report/*.png "$OUT/assets/report/" 2>/dev/null || true
fi

# The annotations document the whole rebuild was built from. On the allowlist
# because the report cites it constantly and managers lose their copy — and the
# repo is PRIVATE, so a GitHub link would 404 for every one of them. This is
# i2i's own document, going back to i2i, behind the site password.
#
# Renamed on the way out: the source filename has spaces, which become %20 in a
# URL and get mangled by mail clients that break long links.
if [ -f "i2i v3 Website Annotations.docx" ]; then
  cp "i2i v3 Website Annotations.docx" "$OUT/i2i-v3-website-annotations.docx"
else
  echo "warning: annotations .docx missing — the report links to it" >&2
fi

# In practice there is one report: the version is frozen at v1.1 and it is
# updated in place, because the site address is what identifies it now, not the
# filename. The glob and the sort stay anyway — if a second file ever does
# appear, the site must not quietly serve whichever one the shell listed first.
# sort -V, not plain sort: plain sort puts v1.9 above v1.10.
latest=$(printf '%s\n' "${reports[@]}" | sort -V | tail -1)
cp "$latest" "$OUT/index.html"

# Alongside the X-Robots-Tag header in netlify.toml and the <meta name="robots">
# that build-report.sh writes into the document itself.
#
# `Disallow: /` already covers every file here, reports included. The named
# lines below are not extra protection — they are there so anyone reading this
# can see the reports are deliberately excluded rather than merely swept up by
# a blanket rule.
#
# WORTH KNOWING: Disallow and noindex do different jobs, and Disallow is the
# weaker of the two for keeping something out of an index. A crawler that
# obeys Disallow never fetches the page, so it never sees the noindex — and a
# URL linked from somewhere else can still be listed, title-less, on that
# basis alone. Nothing links here, so the pair is right for this site. If that
# ever changes, the fix is to REMOVE the Disallow so crawlers can fetch the
# page and read the noindex, not to add more Disallow lines.
{
  printf 'User-agent: *\n'
  printf 'Disallow: /\n'
  for f in "$OUT"/*.html "$OUT"/*.docx; do
    [ -e "$f" ] && printf 'Disallow: /%s\n' "$(basename "$f")"
  done
} > "$OUT/robots.txt"

echo "staged ${#reports[@]} report(s) + ${#docx[@]} docx; / -> $latest"
