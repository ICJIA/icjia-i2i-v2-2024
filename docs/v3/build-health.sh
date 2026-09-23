#!/usr/bin/env bash
#
# Rebuilds the website health check from its Markdown source and its data file
# into everything that gets handed out:
#
#   i2i-website-health-check.json     the numbers (edited by hand, the source of truth)
#   assets/health/*.png               the charts, drawn from the JSON (health-charts.py)
#   i2i-website-health-check.md       the report (edited by hand)
#   i2i-website-health-check.html     single file, charts embedded
#   i2i-website-health-check.docx     for Word
#   i2i-website-health-check.llm.md   plain text for an AI assistant, generated here
#
# Run it after ANY edit to the .md or the .json.
#
#   ./build-health.sh
#
# The report is updated in place when a new health check is run: the filename
# does not change, the edition in the title block does, and the previous
# edition's figures stay in the report as the baseline. Update
# astro/docs-portal/docs.json's `updated` date and highlights with it.
#
# Same load-bearing pandoc flags as build-report.sh (see there for why):
# -implicit_figures, -smart, and no --toc.

set -euo pipefail

BASE="i2i-website-health-check"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

echo "Building $BASE ..."

python3 health-charts.py

pandoc "$BASE.md" -o "$BASE.docx" \
  --standalone \
  -f markdown-smart-implicit_figures

pandoc "$BASE.md" -o "$BASE.html" \
  --standalone \
  --embed-resources \
  -f markdown-smart-implicit_figures \
  --css=report.css \
  --variable header-includes="<meta name=\"robots\" content=\"noindex, nofollow\"><link rel=\"alternate\" type=\"text/markdown\" href=\"$BASE.md\" title=\"Markdown source\"><link rel=\"alternate\" type=\"text/markdown\" href=\"$BASE.llm.md\" title=\"LLM-ready edition\"><link rel=\"alternate\" type=\"application/json\" href=\"$BASE.json\" title=\"The numbers\">"

# Tables scroll sideways on a phone; external links open in a new tab.
python3 - "$BASE.html" <<'PYEOF'
import re, sys
path = sys.argv[1]
html = open(path, encoding='utf-8').read()
html, tables = re.subn(r'(<table[\s>])', r'<div class="table-scroll">\1', html)
html = html.replace('</table>', '</table></div>')
html, links = re.subn(r'<a href="(https?://[^"]+)"(?![^>]*target=)', r'<a href="\1" target="_blank" rel="noopener"', html)
open(path, 'w', encoding='utf-8').write(html)
print(f"  tables wrapped for sideways scrolling: {tables}")
print(f"  external links set to open in a new tab: {links}")
PYEOF

# The plain-text edition: the same report, each chart replaced by its written
# description, under a short note on how to use it with an AI assistant.
python3 - "$BASE" <<'PYEOF'
import re, sys
base = sys.argv[1]
md = open(f"{base}.md", encoding="utf-8").read()
front, body = re.match(r"^---\n(.*?)\n---\n(.*)$", md, re.S).groups()
meta = dict(re.findall(r'^(\w+): "(.*)"$', front, re.M))
body = re.sub(r"!\[([^\]]*)\]\([^)]*\)(\{[^}]*\})?", lambda m: f"[Chart: {m.group(1)}]", body)
header = f"""# {meta['title']} — LLM-ready edition

{meta['subtitle']} · {meta['author']} · {meta['date']}

> **What this file is.** A plain-text copy of the health check at https://i2i-docs.netlify.app/{base}.html, prepared so that anyone can paste it into an AI assistant (Claude, ChatGPT, Gemini or any other) and ask it to check the report. Each chart is replaced by its written description in square brackets; nothing else is changed. Every number in it is also in the data file, https://i2i-docs.netlify.app/{base}.json.
>
> **How to use it.** Paste the whole file into the assistant, then ask, for example: "What changed since July?" "Which recommendations are done, and which are not?" "Is any claim here not supported by the numbers in the appendix?" "What should i2i do first?"
>
> **A note on the numbers.** Visitor figures come from Plausible Analytics, for the 12 months to September 23, 2026. From August 2026 they include some visits by people reviewing the draft site, as the report explains; the clean comparison it uses runs from May 24 to July 31.
---

"""
open(f"{base}.llm.md", "w", encoding="utf-8").write(header + body.lstrip())
print(f"  plain-text edition written: {base}.llm.md")
PYEOF

echo
echo "Verifying ..."

fail=0
check() { # name expected actual
  if [ "$2" = "$3" ]; then printf "  OK    %-46s %s\n" "$1" "$3"
  else printf "  FAIL  %-46s expected %s, got %s\n" "$1" "$2" "$3"; fail=1; fi
}

check "json: valid" "ok" "$(python3 -c "import json;json.load(open('$BASE.json'))" && echo ok || echo invalid)"
check "docx: Word field codes" "0" \
  "$(unzip -p "$BASE.docx" word/document.xml | grep -c 'w:instrText\|w:fldChar' || true)"
check "docx: updateFields" "0" \
  "$(unzip -p "$BASE.docx" word/settings.xml | grep -c 'updateFields' || true)"
check "docx: every chart embedded" "9" "$(unzip -l "$BASE.docx" | grep -c 'word/media/' || true)"
check "html: every chart embedded" "9" "$(grep -o 'src="data:image/png;base64' "$BASE.html" | wc -l | tr -d ' ')"
check "html: carries its own noindex" "1" "$(grep -c '<meta name="robots" content="noindex, nofollow">' "$BASE.html" || true)"
check "html: every external link opens a new tab" "0" \
  "$(grep -oE '<a href="https?://[^"]+"[^>]*>' "$BASE.html" | grep -cv 'target="_blank"' || true)"
check "html: every table is wrapped for narrow screens" "0" \
  "$(python3 -c "
import re; h=open('$BASE.html',encoding='utf-8').read()
print(len(re.findall(r'<table[\s>]',h)) - h.count('<div class=\"table-scroll\"><table'))")"
check "html: every contents link has a target" "0" \
  "$(python3 -c "
import re; h=open('$BASE.html',encoding='utf-8').read()
ids=set(re.findall(r'\bid=\"([^\"]+)\"',h))
print(sum(1 for a in re.findall(r'href=\"#([^\"]+)\"',h) if a not in ids))")"
# Words like "today" were right on the day and wrong ever after (2026-09-23).
check "no relative dates (today, this week, …)" "0" \
  "$(grep -ciE '\btoday\b|\btomorrow\b|\byesterday\b|\bthis (week|month|morning|afternoon)\b|\blast week\b' "$BASE.md" || true)"
check "no email addresses" "0" \
  "$(cat "$BASE.md" "$BASE.llm.md" "$BASE.json" | grep -cE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' || true)"
check "the portal publishes the health check" "ok" \
  "$(grep -q "\"file\": \"$BASE.html\"" ../../astro/docs-portal/docs.json && grep -q 'docs-portal/build.mjs' publish.sh && echo ok || echo missing)"
echo
if [ "$fail" -ne 0 ]; then echo "One or more checks FAILED — do not hand this out."; exit 1; fi
echo "All checks passed. $BASE.docx, $BASE.html and $BASE.llm.md are ready."
