#!/usr/bin/env bash
#
# Builds "What i2i Needs to Do" (i2i-content-checklist) from its Markdown into
# .docx, a single-file .html and the plain-text .llm.md edition, with the same
# load-bearing pandoc flags as build-report.sh: no --toc (a TOC field code
# makes Word warn on open, and pandoc leaves it blank); -implicit_figures;
# -smart so the '--' in v3--i2i.netlify.app survives. Run after ANY edit to
# the .md, then bump the page's `updated` in astro/docs-portal/docs.json.
#
#   ./build-checklist.sh
set -euo pipefail

BASE="i2i-content-checklist"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"
[ -f "$BASE.md" ] || { echo "error: $BASE.md not found"; exit 1; }
TITLE="What i2i Needs to Do"

echo "Building $BASE ..."
pandoc "$BASE.md" -o "$BASE.docx" --standalone -f markdown-smart-implicit_figures
pandoc "$BASE.md" -o "$BASE.html" --standalone --embed-resources \
  -f markdown-smart-implicit_figures --css=report.css --metadata title="$TITLE" \
  --variable header-includes="<meta name=\"robots\" content=\"noindex, nofollow\"><link rel=\"alternate\" type=\"text/markdown\" href=\"$BASE.md\" title=\"Markdown source\"><link rel=\"alternate\" type=\"text/markdown\" href=\"$BASE.llm.md\" title=\"LLM-ready edition\">"

# Tables scroll sideways on a phone; external links open in a new tab.
python3 - "$BASE.html" <<'PYEOF'
import re, sys
path = sys.argv[1]
html = open(path, encoding='utf-8').read()
html, t = re.subn(r'(<table[\s>])', r'<div class="table-scroll">\1', html)
html = html.replace('</table>', '</table></div>')
html, n = re.subn(r'<a href="(https?://[^"]+)"(?![^>]*target=)', r'<a href="\1" target="_blank" rel="noopener"', html)
open(path, 'w', encoding='utf-8').write(html)
print(f"  tables wrapped: {t}; external links open in a new tab: {n}")
PYEOF

# The plain-text edition for pasting into an AI assistant, made by the same
# script as the other reports' editions.
GEN="../../astro/reports/audit-2026-09-22/make-llm-ready.cjs"
if [ -f "$GEN" ]; then
  node "$GEN" "$BASE.md" "$BASE.llm.md" "$TITLE" \
    "https://i2i-docs.netlify.app/$BASE.html" \
    "The companion Progress Report, in the same plain-text form, is at https://i2i-docs.netlify.app/i2i-v3-progress-report-v1.1.llm.md." >/dev/null
  echo "  LLM-ready edition: $BASE.llm.md"
else
  echo "  warning: $GEN not found — $BASE.llm.md not regenerated" >&2
fi

echo; echo "Verifying ..."
fail=0
check() { # name expected actual
  if [ "$2" = "$3" ]; then printf "  OK    %-44s %s\n" "$1" "$3"
  else printf "  FAIL  %-44s expected %s, got %s\n" "$1" "$2" "$3"; fail=1; fi
}
check "docx: Word field codes" "0" \
  "$(unzip -p "$BASE.docx" word/document.xml | grep -c 'w:instrText\|w:fldChar' || true)"
check "docx: updateFields" "0" \
  "$(unzip -p "$BASE.docx" word/settings.xml | grep -c 'updateFields' || true)"
check "html: draft address intact" "v3--i2i.netlify.app" \
  "$(grep -o 'v3--i2i.netlify.app' "$BASE.html" | head -1 || true)"
check "html: carries its own noindex" "1" \
  "$(grep -c 'name="robots" content="noindex, nofollow"' "$BASE.html" || true)"
check "html: every external link opens a new tab" "0" \
  "$(grep -oE '<a href="https?://[^"]+"[^>]*>' "$BASE.html" | grep -cv 'target="_blank"' || true)"
# The portal refuses to publish any file with an email address in it.
check "no email addresses" "0" \
  "$(cat "$BASE.md" "$BASE.html" "$BASE.llm.md" 2>/dev/null | grep -cE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' || true)"
check "the portal publishes the checklist" "ok" \
  "$(grep -q "\"$BASE.html\"" ../../astro/docs-portal/docs.json && echo ok || echo missing)"

echo
if [ "$fail" -ne 0 ]; then echo "One or more checks FAILED — do not hand this out."; exit 1; fi
echo "All checks passed. $BASE.docx, $BASE.html and $BASE.llm.md are ready."
