#!/usr/bin/env bash
#
# Builds the portal's two checklists from their Markdown into .docx, a
# single-file .html and the plain-text .llm.md edition:
#
#   i2i-content-checklist   "What i2i Needs to Do"  — what only i2i can supply
#   MERGE-CHECKLIST         "Merge Checklist"       — every step to launch
#
# with the same load-bearing pandoc flags as build-report.sh: no --toc (a TOC
# field code makes Word warn on open, and pandoc leaves it blank);
# -implicit_figures; -smart so the '--' in v3--i2i.netlify.app survives. Run
# after ANY edit to either .md, then bump that page's `updated` in
# astro/docs-portal/docs.json.
#
#   ./build-checklist.sh                    # both
#   ./build-checklist.sh MERGE-CHECKLIST    # one
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"
GEN="../../astro/reports/audit-2026-09-22/make-llm-ready.cjs"
DOCS="https://i2i-docs.netlify.app"
fail=0

check() { # name expected actual
  if [ "$2" = "$3" ]; then printf "  OK    %-44s %s\n" "$1" "$3"
  else printf "  FAIL  %-44s expected %s, got %s\n" "$1" "$2" "$3"; fail=1; fi
}

build() { # base title companion-note
  local BASE="$1" TITLE="$2" NOTE="$3"
  [ -f "$BASE.md" ] || { echo "error: $BASE.md not found"; exit 1; }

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
  if [ -f "$GEN" ]; then
    node "$GEN" "$BASE.md" "$BASE.llm.md" "$TITLE" "$DOCS/$BASE.html" "$NOTE" >/dev/null
    echo "  LLM-ready edition: $BASE.llm.md"
  else
    echo "  warning: $GEN not found — $BASE.llm.md not regenerated" >&2
  fi

  echo "Verifying $BASE ..."
  check "docx: Word field codes" "0" \
    "$(unzip -p "$BASE.docx" word/document.xml | grep -c 'w:instrText\|w:fldChar' || true)"
  check "docx: updateFields" "0" \
    "$(unzip -p "$BASE.docx" word/settings.xml | grep -c 'updateFields' || true)"
  check "html: carries its own noindex" "1" \
    "$(grep -c 'name="robots" content="noindex, nofollow"' "$BASE.html" || true)"
  check "html: every external link opens a new tab" "0" \
    "$(grep -oE '<a href="https?://[^"]+"[^>]*>' "$BASE.html" | grep -cv 'target="_blank"' || true)"
  # Every "#…" link in the document's own Contents lands on a heading.
  check "html: every contents link has a target" "" \
    "$(for id in $(grep -oE 'href="#[^"]+"' "$BASE.html" | sed 's/href="#//; s/"$//' | sort -u); do
         grep -q "id=\"$id\"" "$BASE.html" || printf '%s ' "$id"; done)"
  # The portal refuses to publish any file with an email address in it.
  check "no email addresses" "0" \
    "$(cat "$BASE.md" "$BASE.html" "$BASE.llm.md" 2>/dev/null | grep -cE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' || true)"
  check "the portal publishes it" "ok" \
    "$(grep -q "\"$BASE.html\"" ../../astro/docs-portal/docs.json && echo ok || echo missing)"
  echo
}

want="${1:-all}"
if [ "$want" = all ] || [ "$want" = i2i-content-checklist ]; then
  build i2i-content-checklist "What i2i Needs to Do" \
    "The companion Progress Report, in the same plain-text form, is at $DOCS/i2i-v3-progress-report-v1.1.llm.md."
  check "content checklist: draft address intact" "v3--i2i.netlify.app" \
    "$(grep -o 'v3--i2i.netlify.app' i2i-content-checklist.html | head -1 || true)"
  echo
fi
if [ "$want" = all ] || [ "$want" = MERGE-CHECKLIST ]; then
  build MERGE-CHECKLIST "Merge Checklist" \
    "What i2i still has to supply, in the same plain-text form, is at $DOCS/i2i-content-checklist.llm.md."
  # Published on a public page: how to reach the mail server stays in the
  # site's own code, not in a recipe here.
  check "merge checklist: no command that sends mail" "0" \
    "$(grep -cE 'curl[^|]*-X *POST' MERGE-CHECKLIST.md || true)"
  echo
fi

if [ "$fail" -ne 0 ]; then echo "One or more checks FAILED — do not hand this out."; exit 1; fi
echo "All checks passed."
