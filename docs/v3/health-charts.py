#!/usr/bin/env python3
"""Draw the health check's charts from its data file.

    python3 health-charts.py            # writes assets/health/*.png

Reads i2i-website-health-check.json — the one place the report's numbers live —
and draws each chart as SVG, then renders it to a 2000-pixel-wide PNG with
rsvg-convert (the report embeds PNGs: Word cannot show SVG reliably). The look
follows the July 2026 edition's charts: navy titles, grey subtitles, green for
good, amber for middling, red for bad.

Months that include visits to the draft site (the data file marks them) are
hatched, so a reader never mistakes reviewers for the public. The deployment
diagram (pipeline.png) is not drawn here: nothing in it has changed since July,
so it is the July edition's picture, kept as a file.
"""
import json
import pathlib
import subprocess
from html import escape

HERE = pathlib.Path(__file__).resolve().parent
DATA = json.loads((HERE / "i2i-website-health-check.json").read_text(encoding="utf-8"))
OUT = HERE / "assets" / "health"

FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif"
NAVY, SUB, INK, MUTED, GRID = "#12467a", "#555555", "#111111", "#888888", "#dddddd"
GREEN, AMBER, SALMON, RED = "#12a012", "#f8b21c", "#ee835a", "#d33c3c"
BLUE, TAN, PURPLE, BAND = "#1c78d4", "#d4a04a", "#7a5cc8", "#eef8ee"
MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()


def svg(width, height, body, defs=""):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" '
        f'viewBox="0 0 {width} {height}" font-family="{FONT}">'
        f"<defs>{defs}</defs>"
        f'<rect width="{width}" height="{height}" fill="#ffffff"/>{body}</svg>'
    )


def text(x, y, s, size=14, weight=400, fill=INK, anchor="start", extra=""):
    return (
        f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{fill}" '
        f'text-anchor="{anchor}" {extra}>{escape(s)}</text>'
    )


def heading(title, subtitle):
    return text(24, 38, title, 25, 700, NAVY) + text(24, 62, subtitle, 15, 400, SUB)


def hatch(pid, color):
    """A bar colour with white diagonal stripes: the months that include draft reviews."""
    return (
        f'<pattern id="{pid}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
        f'<rect width="9" height="9" fill="{color}"/>'
        f'<line x1="0" y1="0" x2="0" y2="9" stroke="#ffffff" stroke-width="3.5" opacity="0.6"/></pattern>'
    )


def month_label(ym):
    return MONTHS[int(ym[5:]) - 1]


def draft_legend(y, color):
    return (
        f'<rect x="24" y="{y - 11}" width="22" height="13" rx="2" fill="url(#h-legend)"/>'
        + text(54, y, "Striped: includes some visits by people reviewing the draft site, which carries the same analytics tag", 12.5, 400, SUB)
    ), hatch("h-legend", color)


def tiles():
    t = DATA["overview"]["twelve_months"]
    minutes, seconds = divmod(t["visit_duration_s"], 60)
    cards = [
        ("VISITORS", f"≈ {t['visitors_approx']:,}", f"▲ {t['visitors_change_pct']}%", GREEN, GREEN, "people came this year"),
        ("BOUNCE RATE", f"{t['bounce_pct']}%", f"▲ {t['bounce_change_pts']} pts", RED, RED, "leave after one page"),
        ("PAGES / VISIT", f"{t['pages_per_visit']}", "≈ flat", AMBER, SUB, "few pages per visit"),
        ("TIME ON SITE", f"{minutes}m {seconds:02d}s", f"▼ {abs(t['visit_duration_change_pct'])}%", AMBER, RED, "vs. a year ago (July: ▼ 25%)"),
    ]
    body = heading("The headline: many more visitors, engagement still to fix",
                   "Past 12 months vs. the year before (to September 23, 2026)")
    w, gap, x0, y0, h = 235, 20, 0, 70, 186
    for i, (label, value, delta, bar, dcolor, note) in enumerate(cards):
        x = x0 + i * (w + gap)
        body += (
            f'<rect x="{x + 1}" y="{y0}" width="{w - 2}" height="{h}" rx="12" fill="#ffffff" stroke="#e2e0dc" stroke-width="1.5"/>'
            f'<path d="M{x + 1},{y0 + 8} a8,8 0 0 1 8,-8 h{w - 18} a8,8 0 0 1 8,8 v0 h-{w - 2} z" fill="{bar}"/>'
            f'<rect x="{x + 1}" y="{y0 + 1}" width="{w - 2}" height="7" fill="{bar}"/>'
        )
        cx = x + w / 2
        body += text(cx, y0 + 40, label, 14, 700, MUTED, "middle", 'letter-spacing="1.2"')
        body += text(cx, y0 + 98, value, 42, 700, NAVY, "middle")
        body += text(cx, y0 + 134, delta, 18, 700, dcolor, "middle")
        body += text(cx, y0 + 164, note, 13.5, 400, SUB, "middle")
    return svg(1000, 272, body)


def column_chart(title, subtitle, values, labels, fmt, color_for, band=None, ymax=None, draft=None, height=400, tick_values=None):
    left, right, top, bottom = 52, 20, 90, height - 62
    ymax = ymax or max(values) * 1.18
    plot_h = bottom - top
    step = (1000 - left - right) / len(values)
    bar_w = step * 0.6
    defs, body = "", heading(title, subtitle)
    # grid
    ticks = band["ticks"] if band else (tick_values or [round(ymax * f) for f in (0, 0.25, 0.5, 0.75, 1)])
    for tv in ticks:
        y = bottom - tv / ymax * plot_h
        body += f'<line x1="{left}" y1="{y:.1f}" x2="{1000 - right}" y2="{y:.1f}" stroke="{GRID}" stroke-width="1"/>'
        body += text(left - 8, y + 5, (band["tick_fmt"] if band else str)(tv), 12, 400, MUTED, "end")
    if band:
        yb = bottom - band["value"] / ymax * plot_h
        body += f'<rect x="{left}" y="{yb:.1f}" width="{1000 - left - right}" height="{bottom - yb:.1f}" fill="{BAND}"/>'
        for tv in ticks:  # redraw grid over the band
            y = bottom - tv / ymax * plot_h
            body += f'<line x1="{left}" y1="{y:.1f}" x2="{1000 - right}" y2="{y:.1f}" stroke="{GRID}" stroke-width="1" opacity="0.8"/>'
        body += f'<line x1="{left}" y1="{yb:.1f}" x2="{1000 - right}" y2="{yb:.1f}" stroke="{GREEN}" stroke-width="1.6" stroke-dasharray="6 5"/>'
        body += text(left - 8, yb + 5, band["label"], 12, 700, GREEN, "end")
    body += f'<line x1="{left}" y1="{bottom}" x2="{1000 - right}" y2="{bottom}" stroke="#b9b9b9" stroke-width="1.5"/>'
    patterns = {}
    for i, (v, lab) in enumerate(zip(values, labels)):
        x = left + i * step + (step - bar_w) / 2
        y = bottom - v / ymax * plot_h
        color = color_for(v)
        fill = color
        if draft and draft[i]:
            pid = f"h{color[1:]}"
            if pid not in patterns:
                patterns[pid] = hatch(pid, color)
            fill = f"url(#{pid})"
        body += f'<rect x="{x:.1f}" y="{y:.1f}" width="{bar_w:.1f}" height="{bottom - y:.1f}" rx="3" fill="{fill}"/>'
        body += text(x + bar_w / 2, y - 8, fmt(v), 13, 700, INK, "middle")
        body += text(x + bar_w / 2, bottom + 20, lab, 12.5, 400, SUB, "middle")
    defs += "".join(patterns.values())
    if draft and any(draft):
        legend, pat = draft_legend(height - 16, MUTED)
        body += legend
        defs += pat
    return svg(1000, height, body, defs)


def visitors_by_month():
    rows = DATA["by_month"]
    labels = [month_label(r["month"]) + ("*" if r.get("partial") else "") for r in rows]
    return column_chart(
        "More people are finding the site",
        "Visitors each month, October 2025 – September 2026 (* September to the 23rd)",
        [r["visitors"] for r in rows], labels, str, lambda v: BLUE,
        ymax=270, draft=[r.get("includes_draft_reviews", False) for r in rows], tick_values=[0, 50, 100, 150, 200, 250],
    )


def bounce_by_month():
    rows = DATA["by_month"]
    color = lambda v: GREEN if v <= 50 else (SALMON if v >= 65 else AMBER)
    return column_chart(
        "Leaving after one page: still too many",
        "Bounce rate each month — higher is worse (October 2025 – September 2026)",
        [r["bounce_pct"] for r in rows], [month_label(r["month"]) for r in rows],
        lambda v: f"{v}%", color,
        band={"value": 50, "label": "50%", "ticks": [0, 20, 40, 60, 80], "tick_fmt": lambda t: f"{t}%"},
        ymax=80, draft=[r.get("includes_draft_reviews", False) for r in rows],
    )


def hbar_chart(title, subtitle, rows, height, label_w=300, value_max=None):
    """rows: (label, value, display, colour, note, marker_value, marker_label)."""
    left = 24 + label_w
    right = 190
    vmax = value_max or max(r[1] for r in rows)
    scale = (1000 - left - right) / vmax
    body = heading(title, subtitle)
    y = 100
    for label, value, display, color, note, marker, marker_label in rows:
        w = max(value * scale, 3)
        body += text(left - 14, y + 20, label, 15.5, 700, INK, "end")
        body += f'<rect x="{left}" y="{y}" width="{w:.1f}" height="28" rx="3" fill="{color}"/>'
        # Labels start past whichever reaches further, the bar or July's mark.
        end = w
        if marker is not None:
            mx = left + marker * scale
            end = max(w, marker * scale + 4)
            body += f'<line x1="{mx:.1f}" y1="{y - 4}" x2="{mx:.1f}" y2="{y + 32}" stroke="{INK}" stroke-width="2.5"/>'
        body += text(left + end + 10, y + 20, display, 15.5, 700, INK)
        sub = " · ".join(s for s in (note, marker_label) if s)
        if sub:
            body += text(left + end + 10, y + 38, sub, 11.5, 400, MUTED)
        y += 50
    return svg(1000, height, body)


def bounce_by_page():
    pages = [p for p in DATA["pages"] if p["page"] != "2023 graduation"]
    pages.sort(key=lambda p: -p["bounce_pct"])
    color = lambda v: RED if v >= 75 else (SALMON if v >= 65 else (AMBER if v > 50 else GREEN))
    notes = {"Home": "works well"}
    starred = {"Contact": "Contact *"}  # explained under the chart in the report, as July did
    rows = []
    for p in pages:
        delta = p["bounce_pct"] - p["july_bounce_pct"]
        change = "better" if delta <= -8 else ("worse" if delta >= 8 else "about the same")
        rows.append((starred.get(p["page"], p["page"]), p["bounce_pct"], f"{p['bounce_pct']}%", color(p["bounce_pct"]), notes.get(p["page"], ""),
                     p["july_bounce_pct"], f"July {p['july_bounce_pct']}% — {change}"))
    return hbar_chart("Which pages lose visitors",
                      "Bounce rate by page, past 12 months — the black line is July's figure",
                      rows, 100 + 50 * len(rows) + 10, label_w=300, value_max=100)


def sources():
    g = DATA["sources"]["groups"]
    total = sum(r["visitors"] for r in g)
    colors = [BLUE, GREEN, AMBER, SALMON, PURPLE]
    short = ["Direct", "Search engines", "Links from other websites", "Social media", "AI assistants"]
    notes = ["bookmarks, typed addresses, email links", f"about 4 in 10 visitors ({round(g[1]['visitors'] / total * 100)}%)",
             "icjia.illinois.gov, the Lt. Governor's site, state SharePoint", "Facebook, LinkedIn", "ChatGPT 14, Copilot 1 (July: ChatGPT 9)"]
    rows = [(short[i], r["visitors"], f"{r['visitors']:,}", colors[i], notes[i], None, None) for i, r in enumerate(g)]
    return hbar_chart("How people find the site", "Visitors by source, past 12 months", rows, 100 + 50 * len(rows) + 10,
                      label_w=250, value_max=round(g[0]["visitors"] * 1.35))


def devices():
    d = {r["name"]: r for r in DATA["devices"]}
    desk, mob = d["Desktop / laptop"], d["Mobile phone"]
    total = sum(r["visitors"] for r in DATA["devices"])
    share = lambda r: round(r["visitors"] / total * 100)
    rows = [
        ("Desktop / laptop", share(desk), f"{share(desk)}%", BLUE, f"{desk['bounce_pct']}% leave right away", None, None),
        ("Mobile phone", share(mob), f"{share(mob)}%", TAN, f"{mob['bounce_pct']}% leave right away — worse", None, None),
    ]
    return hbar_chart("Desktop vs. phone", "Share of visitors, past 12 months (July: 66% and 34%)", rows, 210, label_w=220, value_max=100)


def audits():
    a = DATA["audits"]
    lh = a["lighthouse"]
    rings = [
        ("Performance", "99–100", f"100 in {lh['performance']['100']} of {lh['runs']} runs"),
        ("Accessibility", "100", f"all {lh['runs']} runs"),
        ("Best practices", "100", f"all {lh['runs']} runs"),
        ("SEO", "100", f"all {lh['runs']} runs"),
    ]
    body = heading("Still near-perfect technical scores — desktop and phone",
                   f"Google Lighthouse {a['tools']['lighthouse']}, September 23, 2026: the 10 most-visited pages, each category out of 100")
    for i, (label, value, note) in enumerate(rings):
        cx, cy = 125 + i * 250, 172
        body += f'<circle cx="{cx}" cy="{cy}" r="66" fill="none" stroke="{GREEN}" stroke-width="15"/>'
        body += text(cx, cy + (13 if len(value) <= 3 else 11), value, 40 if len(value) <= 3 else 31, 700, NAVY, "middle")
        body += text(cx, cy + 102, label, 16, 700, SUB, "middle")
        body += text(cx, cy + 122, note, 12, 400, MUTED, "middle")
    body += f'<rect x="0" y="318" width="1000" height="44" rx="10" fill="#e7f5e7"/>'
    body += text(22, 346, f"✓ axe-core audit: {a['axe']['violations']} accessibility violations", 17, 700, "#0d7a0d")
    body += text(978, 346, f"10 most-visited pages · desktop and phone · {a['axe']['runs']} runs", 13, 400, SUB, "end")
    return svg(1000, 366, body)


def status_icon(x, y, kind):
    if kind == "done":
        return (f'<circle cx="{x}" cy="{y}" r="9" fill="{GREEN}"/>'
                f'<path d="M{x - 4.5},{y + 0.5} l3,3 l6,-7" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>')
    if kind == "draft":
        return (f'<circle cx="{x}" cy="{y}" r="8" fill="#ffffff" stroke="#ffffff" stroke-width="2"/>'
                f'<path d="M{x},{y - 8} a8,8 0 0 1 0,16 z" fill="{AMBER}"/>'
                f'<circle cx="{x}" cy="{y}" r="8" fill="none" stroke="{AMBER}" stroke-width="2"/>')
    return f'<circle cx="{x}" cy="{y}" r="8" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.9"/>'


def roadmap():
    phases = [
        ("IMMEDIATE", "Next few weeks", "#1765c0", [
            ("draft", "Fix the 3 worst pages"), ("done", "No expired grants listed"),
            ("done", "Keep the perfect scores"), ("done", "Count only the live site (new)")]),
        ("INTERIM", "1–3 months", "#0f4474", [
            ("todo", "Refresh every key page"), ("draft", "Clear next steps (buttons)"),
            ("todo", "Start a review calendar")]),
        ("LONG-TERM", "3–12 months", "#8a3e12", [
            ("draft", "Visual refresh, then re-test"), ("todo", "Grow content for search"),
            ("done", "Re-measure each quarter")]),
    ]
    body = heading("The phased plan — where each step stands", "September 2026, against the July 2026 plan")
    for i, (name, when, color, items) in enumerate(phases):
        x = i * 350
        body += f'<rect x="{x}" y="86" width="300" height="214" rx="14" fill="{color}"/>'
        body += text(x + 24, 124, name, 24, 700, "#ffffff")
        body += text(x + 24, 150, when, 14.5, 400, "#e8eef6")
        for j, (kind, label) in enumerate(items):
            y = 184 + j * 30
            body += status_icon(x + 33, y - 5, kind) + text(x + 52, y, label, 14.5, 400, "#ffffff")
        if i < 2:
            body += f'<path d="M{x + 314},172 l14,15 l-14,15" fill="none" stroke="#8a8a8a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
    legend = [("done", "Done"), ("draft", "Built on the draft, waiting for launch"), ("todo", "Not started")]
    lx = 24
    for kind, label in legend:
        icon = status_icon(lx + 9, 324, kind).replace("#ffffff\" stroke-width=\"2.2\" opacity=\"0.9\"", f"{MUTED}\" stroke-width=\"2.2\"")
        body += icon + text(lx + 26, 329, label, 13, 400, SUB)
        lx += 26 + len(label) * 6.4 + 30
    return svg(1000, 346, body)


CHARTS = {
    "tiles": tiles, "visitors-by-month": visitors_by_month, "sources": sources,
    "bounce-by-month": bounce_by_month, "bounce-by-page": bounce_by_page,
    "devices": devices, "audits": audits, "roadmap": roadmap,
}

if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, draw in CHARTS.items():
        svg_path = OUT / f"{name}.svg"
        svg_path.write_text(draw(), encoding="utf-8")
        subprocess.run(["rsvg-convert", "-w", "2000", "-b", "white", "-o", str(OUT / f"{name}.png"), str(svg_path)], check=True)
        svg_path.unlink()
        print(f"  chart: assets/health/{name}.png")
