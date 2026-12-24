#!/usr/bin/env python3
"""paper_brief.py — mine a LaTeX survey manuscript for repo/website copy material.

Usage:
    python3 paper_brief.py main.tex --out paper-brief.md
    python3 paper_brief.py main.tex --json paper-brief.json

Extracts (best-effort, dependency-free):
  * title, author line, anonymous flag, abstract, keywords
  * numbered contributions (if a "Contributions" subsection has an enumerate)
  * section / subsection outline
  * figure captions (\\rsiart{..}{..}{name}{caption}{alt} and figure environments' \\caption)
  * numeric / short-string \\newcommand macros (the "fact ledger")
  * authority-matrix stats if sibling extract_matrix.py can parse the manuscript
The output is a starting draft: always read it against the manuscript before publishing.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))


def brace_arg(s: str, start: int) -> tuple[str, int]:
    """Return (content, end_index) for a {...} group starting at s[start] == '{'."""
    assert s[start] == "{"
    depth, i, out = 0, start, []
    while i < len(s):
        ch = s[i]
        if ch == "{":
            depth += 1
            if depth > 1:
                out.append(ch)
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return "".join(out), i + 1
            out.append(ch)
        else:
            out.append(ch)
        i += 1
    return "".join(out), i


def strip_comments(tex: str) -> str:
    return "\n".join(re.sub(r"(?<!\\)%.*$", "", line) for line in tex.splitlines())


def clean(s: str) -> str:
    s = s.strip()
    s = s.replace(r"\skillinf", "Skill∞").replace(r"\&", "&").replace("%", r"\%")
    s = re.sub(r"\\emph\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\textbf\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\textit\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\texttt\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\cite(?:\[[^\]]*\])?\{[^}]*\}", "", s)
    s = re.sub(r"\\href\{[^{}]*\}\{([^{}]*)\}", r"\1", s)
    # drop refs together with the empty parenthetical they leave behind: "(Table~\ref{..})" -> ""
    s = re.sub(r"\(\s*(?:Table|Appendix|App\.|Figure|Fig\.|Section|Sec\.|Equation|Eq\.)\s*~?\\ref\{[^}]*\}\s*\)", "", s)
    s = re.sub(r"\\ref\{[^}]*\}|\\eqref\{[^}]*\}|\\label\{[^}]*\}", "", s)
    s = s.replace("---", "—").replace("--", "–").replace("~", " ")
    s = re.sub(r"\\[a-zA-Z]+\*?(\[[^\]]*\])?", "", s)
    s = s.replace("{", "").replace("}", "")
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r"\.{2,}", ".", s)
    s = re.sub(r"\s+([.,;:)])", r"\1", s)
    return s.strip()


def find_title(tex: str) -> str:
    m = re.search(r"\\title(?:\[[^\]]*\])?\{", tex)
    if not m:
        return ""
    arg, _ = brace_arg(tex, m.end() - 1)
    return clean(arg)


def _acmart_affiliation(arg: str) -> str:
    """Affiliation group (``\\institution{..}\\city{..}\\country{..}``) -> readable label."""
    parts = []
    for key in ("institution", "city"):
        m = re.search(r"\\" + key + r"\{([^{}]*)\}", arg)
        if m and m.group(1).strip():
            parts.append(clean(m.group(1)))
    return ", ".join(parts)


def find_author(tex: str) -> str:
    # Native acmart author block: several \author{Name} followed by \affiliation{..},
    # \authornote{..}, \authornotemark[..] and \email{..}.  Falls back to the legacy
    # single \author{Name \\ affiliation} block used before Edition 47.
    abs_at = tex.find("\\begin{abstract}")
    pre = tex[:abs_at] if abs_at != -1 else tex
    if pre.count("\\author{") > 1:
        authors: list[dict] = []
        notes: list[str] = []
        pos = pre.find("\\author{")
        token = re.compile(r"\\(author|authornote|authornotemark|affiliation|email)\b")
        while True:
            m = token.search(pre, pos)
            if not m:
                break
            kind = m.group(1)
            i = m.end()
            if kind == "authornotemark":
                tail = re.match(r"\[[^\]]*\]", pre[i:])
                pos = i + (tail.end() if tail else 0)
                continue
            if i >= len(pre) or pre[i] != "{":
                pos = i
                continue
            arg, end = brace_arg(pre, i)
            if kind == "author":
                authors.append({"name": clean(arg), "aff": [], "email": ""})
            elif kind == "authornote":
                notes.append(clean(arg))
            elif kind == "email":
                if authors and not authors[-1]["email"]:
                    authors[-1]["email"] = clean(arg)  # usually already inside \authornote
            elif kind == "affiliation":
                aff = _acmart_affiliation(arg)
                if authors and aff:
                    authors[-1]["aff"].append(aff)
            pos = end
        chunks = []
        for a in authors:
            label = a["name"]
            if a["aff"]:
                label += " (" + "; ".join(a["aff"]) + ")"
            chunks.append(label)
        line = ", ".join(chunks)
        if notes:
            line += " · " + " ".join(notes)
        return line
    m = re.search(r"\\author\{", tex)
    if not m:
        return ""
    arg, _ = brace_arg(tex, m.end() - 1)
    return clean(arg)


def find_env(tex: str, env: str) -> str:
    m = re.search(r"\\begin\{" + env + r"\}(.*?)\\end\{" + env + r"\}", tex, flags=re.S)
    return m.group(1).strip() if m else ""


def find_keywords(tex: str) -> list[str]:
    m = re.search(r"\\keywords\{", tex)
    if not m:
        return []
    arg, _ = brace_arg(tex, m.end() - 1)
    return [k.strip() for k in re.split(r",\s*", arg) if k.strip()]


def find_contributions(tex: str) -> list[str]:
    m = re.search(r"\\subsection\{Contributions\}(.*?)(?=\\subsection\{|\\section\{)", tex, flags=re.S)
    if not m:
        return []
    body = m.group(1)
    items = []
    for im in re.finditer(r"\\item\s+(.*?)(?=\\item\s|\\end\{enumerate\})", body, flags=re.S):
        text = im.group(1).strip()
        # split "Lead. Rest" for readability
        items.append(clean(re.sub(r"\\emph\{([^{}]*)\}\.?", r"\1.", text)))
    return items


def find_outline(tex: str, body_start: int) -> list[dict]:
    out = []
    for m in re.finditer(r"\\(section|subsection)\{", tex[body_start:]):
        arg, _ = brace_arg(tex, body_start + m.end() - 1)
        out.append({"level": m.group(1), "title": clean(arg)})
    return out


def find_figures(tex: str) -> list[dict]:
    figs, seen = [], set()
    for m in re.finditer(r"\\rsiart\{[^{}]*\}\{[^{}]*\}\{([^{}]+)\}\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}", tex):
        name, cap, alt = clean(m.group(1)), clean(m.group(2)), clean(m.group(3))
        figs.append({"name": name, "caption": cap, "alt": alt})
        seen.add(name)
    for m in re.finditer(r"\\begin\{figure\*?\}(.*?)\\end\{figure\*?\}", tex, flags=re.S):
        env = m.group(1)
        cm = re.search(r"\\caption\{", env)
        if not cm:
            continue
        cap, _ = brace_arg(env, cm.end() - 1)
        if re.search(r"#\d", cap) or re.search(r"#\d", env[:40]):
            continue  # macro-definition placeholder (\caption{#5}), not a real figure
        lab = re.search(r"\\label\{([^}]+)\}", env)
        name = lab.group(1) if lab else f"figure-{len(figs) + 1}"
        if name in seen:
            continue
        figs.append({"name": name, "caption": clean(cap), "alt": ""})
        seen.add(name)
    return figs


def find_macros(tex: str) -> list[tuple[str, str]]:
    out, seen = [], set()
    for m in re.finditer(r"\\newcommand\{\\([A-Za-z]+)\}\{", tex):
        name = m.group(1)
        if name in seen:
            continue
        arg, _ = brace_arg(tex, m.end() - 1)
        val = clean(arg) if "\\" not in arg else ""
        if val and len(val) <= 80 and not arg.lstrip().startswith("\\"):
            out.append((name, val))
            seen.add(name)
    return out


def matrix_stats(tex_path: Path) -> dict | None:
    try:
        import extract_matrix  # type: ignore

        data, stats = extract_matrix.build(tex_path, extract_matrix.DEFAULT_COLUMNS)
        codes = {}
        for r in data["reports"]:
            for col in data["columns"]:
                for e in r["cells"][col]:
                    codes.setdefault(e["code"], 0)
                    codes[e["code"]] += 1
        stats["reports_list"] = [r["name"] for r in data["reports"]]
        stats["codes"] = dict(sorted(codes.items()))
        return stats
    except SystemExit:
        return None
    except Exception as e:  # noqa: BLE001
        print(f"note: matrix extraction skipped ({e})", file=sys.stderr)
        return None


def build_brief(tex_path: Path) -> dict:
    raw = tex_path.read_text(encoding="utf-8", errors="ignore")
    tex = strip_comments(raw)
    doc = tex.find(r"\begin{document}")
    body_start = doc if doc >= 0 else 0
    title = find_title(tex)
    author = find_author(tex)
    macros = find_macros(tex)
    macro_map = dict(macros)

    def resolve(text: str) -> str:
        # substitute simple numeric/short macros (\OutcomeCount -> 33) without touching longer command names
        for k, v in macro_map.items():
            text = re.sub(r"\\" + re.escape(k) + r"(?![A-Za-z])", v.replace("\\", r"\\"), text)
        return text

    abstract = clean(resolve(find_env(tex, "abstract")))
    keywords = find_keywords(tex)
    contrib = find_contributions(resolve(tex))
    outline = find_outline(tex, body_start)
    figures = find_figures(tex)
    stats = matrix_stats(tex_path)
    return {
        "source": tex_path.name,
        "title": title,
        "author": author,
        "anonymous": "anonymous" in author.lower(),
        "abstract": abstract,
        "keywords": keywords,
        "contributions": contrib,
        "outline": outline,
        "figures": figures,
        "macros": macros,
        "matrix": stats,
    }


def to_markdown(b: dict) -> str:
    L = []
    L.append(f"# Paper brief — {b['title'] or '(untitled)'}\n")
    L.append(f"> Auto-extracted from `{b['source']}` by `paper_brief.py`. Treat as a draft; verify every line against the manuscript before publishing.\n")
    L.append("## Story atoms\n")
    L.append(f"- **Title**: {b['title']}")
    L.append(f"- **Author line**: `{b['author']}` · anonymous = **{b['anonymous']}**")
    if b["keywords"]:
        L.append(f"- **Keywords**: {', '.join(b['keywords'])}")
    L.append("")
    if b["abstract"]:
        L.append("## Abstract (verbatim, cleaned)\n")
        L.append(f"> {b['abstract']}\n")
    if b["contributions"]:
        L.append("## Contributions (from the Contributions subsection)\n")
        for i, c in enumerate(b["contributions"], 1):
            L.append(f"{i}. {c}")
        L.append("")
    if b["outline"]:
        L.append("## Outline\n")
        for o in b["outline"]:
            L.append(("  - " if o["level"] == "subsection" else "- ") + o["title"])
        L.append("")
    if b["figures"]:
        L.append("## Figures\n")
        L.append("| # | id | Caption | Alt |")
        L.append("| ---: | --- | --- | --- |")
        for i, f in enumerate(b["figures"], 1):
            L.append(f"| {i} | `{f['name']}` | {f['caption']} | {f['alt']} |")
        L.append("")
    if b["macros"]:
        L.append("## Numeric / short-string macros (fact ledger)\n")
        L.append("| Macro | Value |")
        L.append("| --- | ---: |")
        for k, v in b["macros"]:
            L.append(f"| `\\{k}` | {v} |")
        L.append("")
    m = b.get("matrix")
    if m:
        L.append("## Authority matrix (auto-extracted)\n")
        L.append(f"- Reports: **{m['reports']}** · cells with codes: **{m['cells']}** · witnesses: **{m['witnesses_in_atlas']}** · orphans attached: **{m['orphan_witnesses_attached']}**")
        L.append(f"- Per column: {m['per_column']}")
        L.append(f"- Codes: {m['codes']}")
        L.append(f"- Missing url: {m['without_url']} · missing locator: {m['without_locator']}")
        L.append(f"- Reports: {', '.join(m.get('reports_list', []))}")
        L.append("")
    return "\n".join(L) + "\n"


def main() -> int:
    ap = argparse.ArgumentParser(description="Extract repo/website copy material from a LaTeX manuscript.")
    ap.add_argument("tex")
    ap.add_argument("--out", help="write markdown brief here")
    ap.add_argument("--json", dest="json_out", help="write JSON brief here")
    args = ap.parse_args()
    tex_path = Path(args.tex)
    brief = build_brief(tex_path)
    md = to_markdown(brief)
    if args.out:
        Path(args.out).write_text(md, encoding="utf-8")
        print(f"wrote {args.out} ({len(md)} chars)")
    if args.json_out:
        Path(args.json_out).write_text(json.dumps(brief, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"wrote {args.json_out}")
    if not args.out and not args.json_out:
        print(md)
    # quick sanity warnings
    if not brief["title"]:
        print("warning: no \\title found", file=sys.stderr)
    if brief["anonymous"]:
        print("note: manuscript is anonymous — keep the repo anonymous until acceptance", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
