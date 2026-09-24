#!/usr/bin/env bash
#
# Rebuilds the accessibility audit from its Markdown source into .docx and a
# single-file .html, with the same load-bearing pandoc flags as build-report.sh
# (no --toc: a TOC field code makes Word warn on open; -implicit_figures so a
# lone image never becomes a figure captioned with its own alt text; -smart so
# the '--' in v3--i2i.netlify.app survives). Run after ANY edit to the .md.
#
#   ./build-audit.sh
#
# Unlike the progress report, this document is SUPPOSED to carry exact dates
# and times — that is its whole point — so the day-level-date checks in
# build-report.sh deliberately do not apply here.
set -euo pipefail

BASE="IDS-accessibility-assessment-i2i-v3draft"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"
[ -f "$BASE.md" ] || { echo "error: $BASE.md not found"; exit 1; }
TITLE="IDS Accessibility Assessment — i2i v3 draft"

echo "Building $BASE ..."
pandoc "$BASE.md" -o "$BASE.docx" --standalone -f markdown-smart-implicit_figures
pandoc "$BASE.md" -o "$BASE.html" --standalone --embed-resources \
  -f markdown-smart-implicit_figures --css=report.css --metadata title="$TITLE" \
  --variable header-includes='<meta name="robots" content="noindex, nofollow"><link rel="alternate" type="text/markdown" href="IDS-accessibility-assessment-i2i-v3draft.md" title="Markdown source"><link rel="alternate" type="text/markdown" href="IDS-accessibility-assessment-i2i-v3draft.llm.md" title="LLM-ready edition">'

python3 - "$BASE.html" <<'PYEOF'
import re, sys
path = sys.argv[1]
html = open(path, encoding='utf-8').read()
html, m = re.subn(r'<a href="(https?://[^"]+)"(?![^>]*target=)', r'<a href="\1" target="_blank" rel="noopener"', html)
open(path, 'w', encoding='utf-8').write(html)
print(f"  external links open in a new tab: {m}")
PYEOF
# Every table becomes a spreadsheet with a CSV download (static files: the docs
# site's CSP allows no scripts). Runs after the link step above.
python3 sheetify.py "$BASE.html" assets/audit/tables

echo; echo "Verifying ..."
fail=0
check() { if [ "$2" = "$3" ]; then printf "  OK    %-44s %s\n" "$1" "$3"; else printf "  FAIL  %-44s expected %s, got %s\n" "$1" "$2" "$3"; fail=1; fi; }
check "docx: Word field codes" "0" "$(unzip -p "$BASE.docx" word/document.xml | grep -c 'w:instrText\|w:fldChar' || true)"
check "docx: updateFields" "0" "$(unzip -p "$BASE.docx" word/settings.xml | grep -c 'updateFields' || true)"
check "docx: draft address intact" "v3--i2i.netlify.app" "$(unzip -p "$BASE.docx" word/document.xml | grep -o 'v3--i2i.netlify.app' | head -1 || true)"
check "html: draft address intact" "v3--i2i.netlify.app" "$(grep -o 'v3--i2i.netlify.app' "$BASE.html" | head -1 || true)"
check "html: carries its own noindex" "1" "$(grep -c '<meta name="robots" content="noindex, nofollow">' "$BASE.html" || true)"
check "html: every table is a spreadsheet" "0" "$(python3 -c "
import re
h=open('$BASE.html',encoding='utf-8').read()
print(len(re.findall(r'<table[\s>]', h)) - len(re.findall(r'<div class=.sheet__scroll table-scroll.><table[\s>]', h)))")"
check "html: a CSV per table" "0" "$(python3 -c "
import re, glob
h=open('$BASE.html',encoding='utf-8').read()
print(len(re.findall(r'<table[\s>]', h)) - len(glob.glob('assets/audit/tables/*.csv')))")"
check "html: all-tables.zip present" "ok" "$([ -s assets/audit/tables/all-tables.zip ] && echo ok || echo missing)"
check "html: every external link opens a new tab" "0" "$(grep -oE '<a href="https?://[^"]+"[^>]*>' "$BASE.html" | grep -cv 'target="_blank"' || true)"
check "html: both screenshots embedded" "2" "$(grep -c 'src="data:image/png;base64' "$BASE.html" || true)"
check "no email addresses" "0" "$(grep -cE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' "$BASE.md" || true)"
# Both sites publish the audit through the documentation portal: its manifest
# must name the audit, and the docs site's publish.sh must run the portal.
check "the portal publishes the audit" "ok" "$(grep -q '"file": "IDS-accessibility-assessment-i2i-v3draft.html"' ../../astro/docs-portal/docs.json && grep -q 'docs-portal/build.mjs' publish.sh && echo ok || echo missing)"
# Every "#…" link in the document (its Contents above all) lands on an id.
# pandoc keeps the underscore in HTML_CodeSniffer's heading id; the hand-written
# Contents link once dropped it, and Pa11y reported the dead link (2.4.1).
check "html: every in-page link has a target" "" \
  "$(for id in $(grep -oE 'href="#[^"]+"' "$BASE.html" | sed 's/href="#//; s/"$//' | sort -u); do
       grep -q "id=\"$id\"" "$BASE.html" || printf '%s ' "$id"; done)"
echo
if [ "$fail" -ne 0 ]; then echo "One or more checks FAILED — do not hand this out."; exit 1; fi
echo "All checks passed. $BASE.docx and $BASE.html are ready."
