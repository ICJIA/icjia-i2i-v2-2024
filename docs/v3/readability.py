#!/usr/bin/env python3
"""
Flesch-Kincaid grade level for the progress report.

The audience is non-technical managers, and the brief is a 4th-to-5th grade
reading level. That is not a style preference: a reader who has to reread a
sentence to parse it stops reading, and this document exists to be read.

  ./readability.py                    # whole report + worst offenders
  ./readability.py --max 6.0          # exit 1 if the overall grade is above 6.0

Measures PROSE only. Tables, headings, code, links and image lines are stripped
first — a table cell is not a sentence, and counting one drags the average in
whichever direction the cell happens to fall.

The syllable count is the usual vowel-group heuristic, not a dictionary. It is
consistently a little high on names and a little low on -tion words, so treat
the number as a dial to turn rather than a certificate. What it is reliably good
at is ranking: the sentences it calls worst really are the worst.
"""
import re
import sys
from pathlib import Path

VOWELS = "aeiouy"


def syllables(word: str) -> int:
    w = re.sub(r"[^a-z]", "", word.lower())
    if not w:
        return 0
    if len(w) <= 3:
        return 1
    w = re.sub(r"(?:[^laeiouy]es|ed|[^laeiouy]e)$", "", w)
    w = re.sub(r"^y", "", w)
    groups = re.findall(r"[aeiouy]+", w)
    return max(1, len(groups))


def prose(md: str) -> str:
    """Body text only — everything a reader reads as a sentence.

    Two things had to be excluded after a first run scored them: the YAML
    frontmatter (`title:` / `subtitle:` are not prose), and list items, which
    have no full stop and so ran together into one 76-word pseudo-sentence
    scoring grade 29. A list item IS a unit the reader parses on its own, so it
    gets a full stop rather than being dropped.
    """
    out = []
    body = md
    if body.startswith("---"):
        end = body.find("\n---", 3)
        if end != -1:
            body = body[end + 4:]

    for line in body.split("\n"):
        s = line.strip()
        if not s:
            continue
        # Table CELLS are prose — the work diary does most of its explaining
        # inside them, and skipping them measured about a third of the document
        # while implying it was the whole thing. Header and separator rows are
        # labels, not sentences, so those still go.
        if s.startswith("|"):
            if re.match(r"^\|[\s:|-]+\|?$", s):
                continue
            cells = [c.strip() for c in s.strip("|").split("|")]
            if all(len(c.split()) <= 4 for c in cells):
                continue  # header row
            s = " ".join(c if c.endswith((".", "!", "?")) else c + "." for c in cells if c)
        elif s.startswith(("#", "---", "```", ":", "!")):
            continue
        listish = False
        if s.startswith(("- ", "* ", "> ")):
            s = s[2:].strip()
            listish = s.startswith(("- ", "* ")) or listish
        if re.match(r"^[-*]\s", s):
            s = re.sub(r"^[-*]\s", "", s)
            listish = True
        if re.match(r"^\d+\.\s", s):
            s = re.sub(r"^\d+\.\s", "", s)
            listish = True
        if listish and s and s[-1] not in ".!?:":
            s += "."
        # Links: keep the words, drop the address.
        s = re.sub(r"\[!\[[^\]]*\]\([^)]*\)[^\]]*\]\([^)]*\)", "", s)
        s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", s)
        s = re.sub(r"`[^`]*`", "", s)          # code spans are addresses here
        s = re.sub(r"[*_]{1,2}", "", s)        # emphasis markers
        s = re.sub(r"\{[^}]*\}", "", s)        # pandoc attributes
        if s:
            out.append(s)
    return " ".join(out)


def sentences(text: str):
    parts = re.split(r"(?<=[.!?])\s+", text)
    return [p.strip() for p in parts if len(re.findall(r"[A-Za-z]", p)) > 3]


def grade(text: str):
    sents = sentences(text)
    words = re.findall(r"[A-Za-z][A-Za-z'-]*", text)
    if not sents or not words:
        return None
    syl = sum(syllables(w) for w in words)
    wps = len(words) / len(sents)
    spw = syl / len(words)
    fk = 0.39 * wps + 11.8 * spw - 15.59
    ease = 206.835 - 1.015 * wps - 84.6 * spw
    return {
        "grade": fk, "ease": ease, "sentences": len(sents),
        "words": len(words), "words_per_sentence": wps,
        "syllables_per_word": spw,
    }


def main() -> int:
    limit = None
    if "--max" in sys.argv:
        limit = float(sys.argv[sys.argv.index("--max") + 1])

    src = Path(__file__).with_name("i2i-v3-progress-report-v1.1.md")
    text = prose(src.read_text(encoding="utf-8"))
    overall = grade(text)
    if not overall:
        print("no prose found — check the stripper")
        return 1

    print(f"  Flesch-Kincaid grade   {overall['grade']:.1f}")
    print(f"  Flesch reading ease    {overall['ease']:.0f}   (60-70 = plain English, 90+ = very easy)")
    print(f"  words per sentence     {overall['words_per_sentence']:.1f}")
    print(f"  syllables per word     {overall['syllables_per_word']:.2f}")
    print(f"  {overall['words']} words in {overall['sentences']} sentences")

    scored = []
    for s in sentences(text):
        g = grade(s)
        if g and g["words"] >= 8:
            scored.append((g["grade"], g["words"], s))
    scored.sort(reverse=True)

    print("\n  Hardest sentences:")
    for gr, wc, s in scored[:12]:
        print(f"   {gr:5.1f}  ({wc:2d}w)  {s[:96]}{'…' if len(s) > 96 else ''}")

    if limit is not None and overall["grade"] > limit:
        print(f"\n  FAIL: grade {overall['grade']:.1f} is above the {limit:.1f} limit")
        return 1
    if limit is not None:
        print(f"\n  OK: grade {overall['grade']:.1f} is within the {limit:.1f} limit")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
