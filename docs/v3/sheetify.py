#!/usr/bin/env python3
"""Turn every table in a pandoc-built report into a spreadsheet: a toolbar with
the table's name, its size and a CSV download; a row-number column; gridlines,
a header row that stays put while the table scrolls, and compact cells. The
CSV files are written next to the report (assets/audit/tables/) so the download
is a plain link — the docs site's Content-Security-Policy allows no scripts.

    python3 sheetify.py REPORT.html assets/audit/tables

Also writes all-tables.zip in the same folder and links it once under the title.
"""
import csv, html as htmlmod, os, re, sys, zipfile
from html.parser import HTMLParser

path, outdir = sys.argv[1], sys.argv[2]
doc = open(path, encoding='utf-8').read()
os.makedirs(outdir, exist_ok=True)
for f in os.listdir(outdir):
    if f.endswith('.csv') or f.endswith('.zip'):
        os.remove(os.path.join(outdir, f))

class TableText(HTMLParser):
    """Rows and cells of one table as plain text (entities decoded, tags dropped)."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.rows, self.row, self.cell, self.in_cell, self.section = [], None, None, False, 'body'
    def handle_starttag(self, tag, attrs):
        if tag == 'thead': self.section = 'head'
        elif tag == 'tbody': self.section = 'body'
        elif tag == 'tr': self.row = []
        elif tag in ('td', 'th'): self.cell, self.in_cell = [], True
        elif tag == 'br' and self.in_cell: self.cell.append(' ')
    def handle_endtag(self, tag):
        if tag in ('td', 'th') and self.in_cell:
            self.row.append(re.sub(r'\s+', ' ', ''.join(self.cell)).strip()); self.in_cell = False
        elif tag == 'tr' and self.row is not None:
            self.rows.append((self.section, self.row)); self.row = None
        elif tag == 'thead': self.section = 'body'
    def handle_data(self, data):
        if self.in_cell: self.cell.append(data)

def plain(s):
    return re.sub(r'\s+', ' ', htmlmod.unescape(re.sub(r'<[^>]+>', '', s))).strip()

def slug(s):
    s = re.sub(r'[^a-z0-9]+', '-', plain(s).lower()).strip('-')
    return s[:70] or 'table'

heads = [(m.start(), m.group(2)) for m in re.finditer(r'<h([23])[^>]*>(.*?)</h\1>', doc, re.S)]
def heading_before(pos):
    name = ''
    for p, h in heads:
        if p < pos: name = h
        else: break
    return plain(name) or 'Table'

def number_rows(t):
    # A table that already numbers its own rows ("#" as its first heading) would
    # otherwise show two number columns side by side.
    first = re.search(r'<thead>.*?<th[^>]*>(.*?)</th>', t, re.S)
    if first and plain(first.group(1)) == '#':
        return t
    # The added column gets its own <col>; without one, pandoc's widths slide one
    # column left and the row number takes the first column's share (half of a
    # two-column table), squeezing the last column.
    t = re.sub(r'<colgroup>', '<colgroup>\n<col class="sheet__n-col" />', t, count=1)
    parts = re.split(r'(<thead>.*?</thead>)', t, flags=re.S)
    for k, part in enumerate(parts):
        if part.startswith('<thead>'):
            parts[k] = re.sub(r'(<tr[^>]*>)', r'\1<th scope="col" class="sheet__n">#</th>', part, count=1)
    t = ''.join(parts)
    tb = re.search(r'<tbody>.*?</tbody>', t, re.S)
    if tb:
        n = [0]
        def num(mm):
            n[0] += 1
            return f'{mm.group(1)}<td class="sheet__n">{n[0]}</td>'
        t = t[:tb.start()] + re.sub(r'(<tr[^>]*>)', num, tb.group(0)) + t[tb.end():]
    return t

ICON_CHARS = ('\u2705', '\u274c', '\u26a0', '\u2139')
KEY_ITEMS = [
    ('\u2705', 'Pass — or a count of zero.'),
    ('\u274c', 'A failure. The one found was fixed the same day.'),
    ('\u26a0\ufe0f', 'A question the engine put to a person because it could not decide by machine. Not a failure; every one was answered in the site\u2019s code the same day.'),
    ('\u2139\ufe0f', 'A reminder from the engine\u2019s fixed checklist, raised on every page of every website. Not a finding.'),
]
def icon_key(open_=False, cls='sheet__key'):
    items = ''.join(f'<li><span class="ico-key">{ch}</span> {htmlmod.escape(text)}</li>' for ch, text in KEY_ITEMS)
    return (f'<details class="{cls}"{" open" if open_ else ""}><summary>What the icons mean</summary>'
            f'<ul class="sheet__key-list">{items}</ul></details>')

tables = list(re.finditer(r'<table[\s>].*?</table>', doc, re.S))
out, last, written = [], 0, []
for i, m in enumerate(tables, 1):
    src = m.group(0)
    parser = TableText(); parser.feed(src)
    head_rows = [r for s, r in parser.rows if s == 'head']
    body_rows = [r for s, r in parser.rows if s == 'body']
    name = heading_before(m.start())
    fname = f'{i:02d}-{slug(name)}.csv'
    with open(os.path.join(outdir, fname), 'w', encoding='utf-8-sig', newline='') as fh:
        w = csv.writer(fh)
        for r in head_rows + body_rows: w.writerow(r)
    written.append(fname)
    ncols = max((len(r) for r in head_rows + body_rows), default=0)
    wrapped = (
        f'<div class="sheet" id="sheet-{i}">'
        f'<div class="sheet__bar"><span class="sheet__name">Table {i} · {htmlmod.escape(name)}</span>'
        f'<span class="sheet__meta">{len(body_rows)} rows × {ncols} columns</span>'
        f'<a class="sheet__csv" href="{outdir}/{fname}" download>Download CSV</a>'
        f'{icon_key() if any(c in src for c in ICON_CHARS) else ""}</div>'
        f'<div class="sheet__scroll table-scroll">{number_rows(src)}</div></div>'
    )
    out.append(doc[last:m.start()]); out.append(wrapped); last = m.end()
out.append(doc[last:])
doc = ''.join(out)

zpath = os.path.join(outdir, 'all-tables.zip')
with zipfile.ZipFile(zpath, 'w', zipfile.ZIP_DEFLATED) as z:
    for f in written: z.write(os.path.join(outdir, f), f)
note = (f'<p class="sheets-note">Every table in this report is a spreadsheet: the button above each one downloads '
        f'it as CSV (opens in Excel, Numbers or Google Sheets), or take '
        f'<a href="{outdir}/all-tables.zip" download>all {len(written)} tables as one ZIP</a>. '
        f'The same data, as one JSON file, is linked in the appendix.</p>')
note = note + icon_key(open_=True, cls='sheet__key sheet__key--top')
doc = doc.replace('</header>', '</header>\n' + note, 1) if '</header>' in doc else doc.replace('<body>', '<body>\n' + note, 1)

CSS = """
<style>
/* Spreadsheet presentation for every table (added by sheetify.py). */
.sheets-note{font-size:.95rem;color:#333;margin:0 0 1.5rem;padding:.6rem .9rem;background:#fff;border:1px solid #c9ced6;border-radius:6px}
.sheet{margin:1.25rem 0 2rem;border:1px solid #b9c0cb;border-radius:6px;background:#fff;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.06)}
.sheet__bar{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem 1rem;padding:.5rem .75rem;background:#e9edf3;border-bottom:1px solid #b9c0cb;font-size:.82rem;line-height:1.3;color:#1f2937}
.sheet__name{font-weight:700}
.sheet__meta{color:#4b5563;font-variant-numeric:tabular-nums}
.sheet__csv{margin-left:auto;font-weight:700;color:#0b3d91;text-decoration:none;border:1px solid #0b3d91;border-radius:4px;padding:.3rem .6rem;background:#fff;white-space:nowrap}
.sheet__csv:hover,.sheet__csv:focus-visible{background:#0b3d91;color:#fff;outline:2px solid #0b3d91;outline-offset:2px}
.sheet__scroll{overflow:auto;max-height:75vh;margin:0;border-radius:0;box-shadow:none}
.sheet table{width:max-content;min-width:100%;border-collapse:separate;border-spacing:0;margin:0;font-size:.82rem;line-height:1.35;font-variant-numeric:tabular-nums}
.sheet th,.sheet td{border-right:1px solid #d5dae2;border-bottom:1px solid #d5dae2;padding:.32rem .55rem;vertical-align:top;text-align:left;background:#fff;max-width:36ch;color:#111}
.sheet th:last-child,.sheet td:last-child{border-right:0}
.sheet thead th{position:sticky;top:0;z-index:1;background:#f3f4f6;color:#111;font-weight:700;border-bottom:2px solid #9aa3b2}
.sheet thead tr{background:#f3f4f6}
.sheet tbody tr:nth-child(even) td{background:#f9fafb}
.sheet tbody tr:hover td{background:#fff7e0}
.sheet tr:last-child td{border-bottom:0}
.sheet .sheet__n{color:#6b7280;text-align:right;font-variant-numeric:tabular-nums;background:#f3f4f6;min-width:2.2em;position:sticky;left:0;z-index:1}
.sheet thead th.sheet__n{z-index:2}
.sheet td:has(> strong) strong{color:#041f60}
.sheet table td{line-height:1.35}
.sheet__key{flex-basis:100%;font-size:.8rem;color:#1f2937}
.sheet__key summary{cursor:pointer;color:#0b3d91;font-weight:700;padding:.15rem 0;list-style:revert}
.sheet__key summary:focus-visible{outline:2px solid #0b3d91;outline-offset:2px}
.sheet__key-list{margin:.35rem 0 .25rem;padding-left:1.25rem;line-height:1.5}
.sheet__key-list li{margin:0 0 .15rem}
.sheet__key--top{margin:0 0 1.5rem;padding:.6rem .9rem;background:#fff;border:1px solid #c9ced6;border-radius:6px;font-size:.9rem}
.ico-key{display:inline-block;min-width:1.6em}
@media print{.sheet__scroll{max-height:none;overflow:visible}.sheet__csv{display:none}.sheet__key{display:none}}
</style>
"""
doc = doc.replace('</head>', CSS + '</head>', 1)

# Every status icon carries its meaning: a tooltip on hover (title) and an
# accessible name (role="img" + aria-label) so a screen reader hears "pass"
# rather than "check mark button". Only text between tags is touched.
ICONS = {
    '\u2705': ('pass', 'Pass — or a count of zero'),
    '\u274c': ('failure', 'A failure — the one found was fixed the same day'),
    '\u26a0\ufe0f': ('question', 'A question the engine put to a person because it could not decide by machine — not a failure; every one was answered in the site\u2019s code the same day'),
    '\u26a0': ('question', 'A question the engine put to a person because it could not decide by machine — not a failure; every one was answered in the site\u2019s code the same day'),
    '\u2139\ufe0f': ('reminder', 'A reminder from the engine\u2019s fixed checklist — raised on every page of every website; not a finding'),
    '\u2139': ('reminder', 'A reminder from the engine\u2019s fixed checklist — raised on every page of every website; not a finding'),
}
ICON_RX = re.compile('(\u26a0\ufe0f|\u2139\ufe0f|\u2705|\u274c|\u26a0(?!\ufe0f)|\u2139(?!\ufe0f))')
def label_icons(html):
    # One pass with a single alternation, so a wrapped "⚠️" is never matched
    # again by the bare "⚠" fallback (which would split off its emoji selector).
    parts = re.split(r'(<[^>]+>)', html)
    def wrap(m):
        ch = m.group(1); kind, text = ICONS[ch]; esc = htmlmod.escape(text, quote=True)
        return f'<span class="ico ico--{kind}" role="img" aria-label="{esc}" title="{esc}">{ch}</span>'
    for k, part in enumerate(parts):
        if not part.startswith('<'): parts[k] = ICON_RX.sub(wrap, part)
    out = ''.join(parts)
    return out, out.count('class="ico ')
doc, icons = label_icons(doc)
doc = doc.replace('</head>', '<style>.ico{cursor:help;border-bottom:1px dotted #9aa3b2;padding:0 .05em}.ico:hover{background:#fff7e0}</style></head>', 1)
open(path, 'w', encoding='utf-8').write(doc)
print(f'  icons given tooltips and labels: {icons}')
print(f'  spreadsheets: {len(tables)} tables -> {outdir}/ ({len(written)} CSV files + all-tables.zip)')
