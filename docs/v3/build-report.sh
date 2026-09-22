#!/usr/bin/env bash
#
# Rebuilds the manager-facing progress report from its Markdown source into the
# two formats that get handed out: .docx and a single-file .html.
#
# Run this after ANY edit to the .md — the three files must stay in sync.
#
#   ./build-report.sh i2i-v3-progress-report-v1.1
#
# THE VERSION NUMBER IS FROZEN AT v1.1 AND DOES NOT INCREMENT. The report is
# updated in place, and https://i2i-docs.netlify.app serves whatever is current,
# so the filename is no longer how anyone tells copies apart — the week at the
# top of the work diary is. Do not create a v1.2; update v1.1 and rebuild.
#
# Two flags here are load-bearing; do not drop them:
#
#   -implicit_figures   Stops a lone image becoming a <figure> whose CAPTION is
#                       its own alt text, printed under it. Linked images never
#                       trigger it, so this only bit once an unlinked one
#                       existed — the whole alt paragraph appeared as visible
#                       body copy, duplicating the prose beside it. Every image
#                       is linked again now, but leave this off: the next
#                       unlinked image would hit exactly the same thing.
#
#   -f markdown-smart   Turns OFF pandoc's "smart punctuation". Left on, it
#                       rewrites the '--' in https://v3--i2i.netlify.app as an
#                       en dash, silently breaking the one link the report asks
#                       the reader to click.
#
#   (no --toc)          --toc injects a Word FIELD CODE, which makes Word show
#                       "This document contains links that may refer to other
#                       files..." on every open — alarming for a non-technical
#                       reader. The Contents list is written by hand instead.
#
# The HTML is post-processed to open external links in a new tab, so a reader
# clicking through to the preview site does not lose the report.
#
# The script verifies all of the above and fails loudly if any check regresses.

set -euo pipefail

BASE="${1:-i2i-v3-progress-report-v1.1}"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

[ -f "$BASE.md" ] || { echo "error: $BASE.md not found"; exit 1; }

TITLE="The New i2i Website — Progress Report"

echo "Building $BASE ..."

pandoc "$BASE.md" -o "$BASE.docx" \
  --standalone \
  -f markdown-smart-implicit_figures

# The noindex is written INTO the document, not left to the host. netlify.toml
# sends X-Robots-Tag as well, but that only covers i2i-docs.netlify.app — and
# this file gets emailed around and could be re-hosted anywhere. A meta tag
# travels with it.
pandoc "$BASE.md" -o "$BASE.html" \
  --standalone \
  --embed-resources \
  -f markdown-smart-implicit_figures \
  --css=report.css \
  --metadata title="$TITLE" \
  --variable header-includes='<meta name="robots" content="noindex, nofollow"><link rel="alternate" type="text/markdown" href="i2i-v3-progress-report-v1.1.md" title="Markdown source"><link rel="alternate" type="text/markdown" href="i2i-v3-progress-report-v1.1.llm.md" title="LLM-ready edition">'

# Wrap tables so a wide one can still scroll sideways on a phone.
#
# report.css used to do this with `display:block` on the table itself, which
# also stopped the table stretching to full width — so the navy header bar
# ended where the widest cell ended and left bare white beside it. The table is
# a table again; the scrolling moved out here. pandoc emits no wrapper of its
# own, which is why this is done after the fact.
python3 - "$BASE.html" <<'PYEOF'
import re, sys
path = sys.argv[1]
html = open(path, encoding='utf-8').read()
html, n = re.subn(r'(<table[\s>])', r'<div class="table-scroll">\1', html)
html = html.replace('</table>', '</table></div>')
open(path, 'w', encoding='utf-8').write(html)
print(f"  tables wrapped for sideways scrolling: {n}")
PYEOF

# Open external links in a new tab so the reader keeps the report open behind
# them. rel="noopener" is the standard safety pairing for target="_blank".
python3 - "$BASE.html" <<'PYEOF'
import re, sys
path = sys.argv[1]
html = open(path, encoding='utf-8').read()
html, n = re.subn(
    r'<a href="(https?://[^"]+)"(?![^>]*target=)',
    r'<a href="\1" target="_blank" rel="noopener"',
    html,
)
open(path, 'w', encoding='utf-8').write(html)
print(f"  external links set to open in a new tab: {n}")
PYEOF

echo
echo "Verifying ..."

fail=0
check() { # name expected actual
  if [ "$2" = "$3" ]; then printf "  OK    %-44s %s\n" "$1" "$3"
  else printf "  FAIL  %-44s expected %s, got %s\n" "$1" "$2" "$3"; fail=1; fi
}

check "docx: Word field codes" "0" \
  "$(unzip -p "$BASE.docx" word/document.xml | grep -c 'w:instrText\|w:fldChar' || true)"
check "docx: updateFields" "0" \
  "$(unzip -p "$BASE.docx" word/settings.xml | grep -c 'updateFields' || true)"
check "docx: preview URL intact" "v3--i2i.netlify.app" \
  "$(unzip -p "$BASE.docx" word/document.xml | grep -o 'v3--i2i.netlify.app' | head -1 || true)"
check "html: preview URL intact" "v3--i2i.netlify.app" \
  "$(grep -o 'v3--i2i.netlify.app' "$BASE.html" | head -1 || true)"
# Two patterns, because the weekday check alone let "on 11 August" through.
# The diary is deliberately week-level: a manager reading day-level dates on
# individual pieces of work reads the gaps between them as days not worked. See
# the report's section 2.
#
# A DIARY WEEK RUNS SUNDAY TO SATURDAY. Work done on a Sunday belongs to the new
# week, not the one that just ended:
#
#     Week 1 = 2 Aug 2026 - 8 Aug     Week 2 = 9 Aug - 15 Aug
#     Week 3 = 16 Aug - 22 Aug        ... and so on
#
# Since 2026-08-17 the week labels themselves carry their range — "Week 2 ·
# August 9–15, 2026" — so a reader can see how fresh the report is without any
# single piece of work being dated. That exact shape (en dash range, comma,
# year) is the ONE day-level form allowed through: the check strips it first,
# then fails on any day-level date left anywhere else. Weekday names stay
# banned everywhere, the labels included.
check "html: no weekday names" "0" \
  "$(grep -cE 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday' "$BASE.html" || true)"
check "html: no day-level dates outside week labels" "0" \
  "$(python3 -c "
import re
h=open('$BASE.html',encoding='utf-8').read()
mon=r'(?:January|February|March|April|May|June|July|August|September|October|November|December)'
# The permitted week-label ranges: 'August 2–8, 2026'; a month boundary as
# 'August 30 – September 5, 2026'; a year boundary as
# 'December 27, 2026 – January 2, 2027'. Longest form stripped first.
h=re.sub(mon+r' \d{1,2}, \d{4} – '+mon+r' \d{1,2}, \d{4}','',h)
h=re.sub(mon+r' \d{1,2}(?:–\d{1,2}| – '+mon+r' \d{1,2}), \d{4}','',h)
pats=[r'\d{1,2} '+mon, mon+r' \d{1,2}[^0-9]', r'\d{4}-\d{2}-\d{2}', r'\d{1,2}/\d{1,2}/\d{2,4}']
print(sum(len(re.findall(p,h)) for p in pats))
")"

untargeted=$(grep -oE '<a href="https?://[^"]+"[^>]*>' "$BASE.html" | grep -cv 'target="_blank"' || true)
check "html: every external link opens a new tab" "0" "$untargeted"

# The preview-address pictures. The brief was that a non-technical reader must
# not be able to lose the address, so their presence is a requirement of the
# document, not decoration — and an image that is not wrapped in a link is a
# picture of a URL that does nothing when clicked, which is worse than no
# picture at all. Both formats are checked because they are handed out
# separately and Word handles linked images through a different mechanism.
check "html: preview pictures present (>=5)" "ok" \
  "$([ "$(grep -c '<img' "$BASE.html" || true)" -ge 5 ] && echo ok || echo no)"
check "html: every picture is clickable" "0" \
  "$(python3 -c "
import re
h=open('$BASE.html',encoding='utf-8').read()
print(len([m for m in re.finditer(r'<img[^>]*>', h)
           if not re.search(r'<a\b[^>]*>\s*\$', h[:m.start()])]))
")"
# The two side-by-side pictures must each open THEIR OWN site — left to
# i2i.illinois.gov, right to the draft. Swapped, they would teach the exact
# confusion the pair exists to remove, and the page would look entirely correct
# while doing it. Matched on alt text, so this survives the images being
# re-rendered or re-ordered.
check "html: the live picture opens the live site" "ok" \
  "$(python3 -c "
import re
h=open('$BASE.html',encoding='utf-8').read()
m=re.search(r'<a[^>]*href=.([^\"]+).[^>]*>\s*<img[^>]*The live website[^>]*>', h)
print('ok' if m and m.group(1).startswith('https://i2i.illinois.gov') else 'wrong-or-missing')
")"
check "html: the draft picture opens the draft" "ok" \
  "$(python3 -c "
import re
h=open('$BASE.html',encoding='utf-8').read()
m=re.search(r'<a[^>]*href=.([^\"]+).[^>]*>\s*<img[^>]*The draft, v3[^>]*>', h)
print('ok' if m and m.group(1).startswith('https://v3--i2i.netlify.app') else 'wrong-or-missing')
")"
# Reading level. The audience is non-technical managers who use "no time" as a
# reason not to read something, so a sentence that has to be read twice is a
# sentence that does not get read once.
#
# GATE AT 7.0, raised twice on the site owner's call. The instruction that
# matters: "I don't want to keep data from people — so if it needs a bump to 7
# or 8, so be it." A reading score is a means, not the goal. Never delete a fact
# or a figure to make this number smaller; a manager who keeps reading a slightly
# harder sentence is better served than one given a simpler report with less in
# it.
#
# The document sits around 5, so 7.0 is deliberate slack for adding evidence.
# It exists only to catch a drift back toward the dense original, not to police
# sentences.
#
# ./readability.py on its own prints the number and ranks the worst sentences.
check "html: every table is wrapped for narrow screens" "0" \
  "$(python3 -c "
import re
h=open('$BASE.html',encoding='utf-8').read()
tables=len(re.findall(r'<table[\s>]', h))
wrapped=len(re.findall(r'<div class=.table-scroll.><table[\s>]', h))
print(tables - wrapped)
")"
# The annotations download. The report cites that document throughout and the
# repo is private, so this link is the only way a manager gets it back. A link
# to a file publish.sh does not ship is a dead end on the one page that promises
# it — so check the source file is here and that publish.sh still carries it.
check "annotations source present" "ok" \
  "$([ -f "i2i v3 Website Annotations.docx" ] && echo ok || echo missing)"
check "publish.sh ships the annotations" "ok" \
  "$(grep -q 'i2i-v3-website-annotations.docx' publish.sh && echo ok || echo missing)"
check "report links to the annotations download" "ok" \
  "$(grep -q 'i2i-v3-website-annotations.docx' "$BASE.html" && echo ok || echo missing)"
check "reading level (Flesch-Kincaid <= 7.0)" "ok" \
  "$(./readability.py --max 7.0 >/dev/null 2>&1 && echo ok || echo too-hard)"
check "html: carries its own noindex" "1" \
  "$(grep -c '<meta name="robots" content="noindex, nofollow">' "$BASE.html" || true)"
check "docx: every picture is clickable" "0" \
  "$(unzip -p "$BASE.docx" word/document.xml | python3 -c "
import re,sys
x=sys.stdin.read()
linked=set()
for m in re.findall(r'<w:hyperlink.*?</w:hyperlink>', x, re.S):
    for d in re.findall(r'<w:drawing.*?</w:drawing>', m, re.S):
        linked.add(d)
bad=0
for d in re.findall(r'<w:drawing.*?</w:drawing>', x, re.S):
    if d not in linked:
        bad+=1
print(bad)
")"

echo
if [ "$fail" -ne 0 ]; then echo "One or more checks FAILED — do not hand this out."; exit 1; fi
echo "All checks passed. $BASE.docx and $BASE.html are ready."
