#!/usr/bin/env python3
"""inline_site_assets.py — make site/index.html self-contained by embedding local images.

Replaces every `<img src="assets/...">`, `<source src>`/`<video poster>` and the favicon link with a base64 data URI so the
single-file site renders everywhere: file://, GitHub Pages, or sandboxed preview panels that
inject the HTML without serving sibling files. Anchor links `<a href="assets/...">` are kept
as relative paths (they open the raw file when hosted normally; the JS lightbox uses the
already-embedded image data).

Usage:
    python3 scripts/inline_site_assets.py site/index.html
    python3 scripts/inline_site_assets.py site/index.html --check   # exit 1 if not inlined
"""
from __future__ import annotations

import argparse
import base64
import re
import sys
from pathlib import Path

MIME = {'.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml'}
ATTR_RE = re.compile(r'\b(src|href|poster)="(assets/[^"]+)"')


def main() -> int:
    ap = argparse.ArgumentParser(description="Embed local images of site/index.html as data URIs.")
    ap.add_argument("html")
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()
    p = Path(args.html)
    base = p.parent
    text = p.read_text(encoding="utf-8")
    stats = {"inlined": 0, "bytes_before": len(text.encode("utf-8"))}

    def repl(m: re.Match) -> str:
        attr, rel = m.group(1), m.group(2)
        if attr == "href" and "favicon" not in rel:
            return m.group(0)  # keep anchor hrefs relative
        fp = (base / rel).resolve()
        if not fp.exists():
            print(f"warning: missing asset {rel}", file=sys.stderr)
            return m.group(0)
        mime = MIME.get(fp.suffix.lower())
        if not mime:
            return m.group(0)
        uri = f"data:{mime};base64," + base64.b64encode(fp.read_bytes()).decode("ascii")
        stats["inlined"] += 1
        return f'{attr}="{uri}"'

    out = ATTR_RE.sub(repl, text)
    stats["bytes_after"] = len(out.encode("utf-8"))
    if args.check:
        if out != text:
            print(f"out of date: {p} still references external assets; run inline_site_assets.py")
            return 1
        print(f"up to date ({stats['inlined']} embedded assets)")
        return 0
    p.write_text(out, encoding="utf-8")
    print(f"inlined {stats['inlined']} assets · {stats['bytes_before']/1024:.0f} KB -> {stats['bytes_after']/1024:.0f} KB · {p}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
