#!/usr/bin/env python3
"""build_site.py — assemble site/index.html from the sources in site/src/, bind the matrix
JSON, and inline every local asset into a single self-contained file.

Usage (from anywhere):
    python3 site/src/build_site.py
    python3 site/src/build_site.py --check      # rebuild into memory and diff against site/index.html

Sources (edit these, never site/index.html directly):
    site/src/rsi_site_head.html   document head, meta, fonts, JSON-LD
    site/src/rsi_site_css_v5.css  all styles
    site/src/rsi_site_body_v3.html markup
    site/src/rsi_site_js_v3.js    behaviour
"""
from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parent.parent


def assemble() -> str:
    css = (HERE / "rsi_site_css_v5.css").read_text(encoding="utf-8")
    extra_path = HERE / "rsi_site_extra.css"
    extra = extra_path.read_text(encoding="utf-8") if extra_path.exists() else ""
    body = (HERE / "rsi_site_body_v3.html").read_text(encoding="utf-8")
    js = (HERE / "rsi_site_js_v3.js").read_text(encoding="utf-8")
    head = (HERE / "rsi_site_head.html").read_text(encoding="utf-8")
    return head.replace("__CSS__", css + extra).replace("__BODY__", body).replace("__JS__", js)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="verify site/index.html is up to date")
    args = ap.parse_args()

    site_index = REPO / "site" / "index.html"
    out = assemble()

    if args.check:
        # run the full assembly (assemble -> bind data -> inline assets) on a sibling
        # temp file so the comparison is byte-exact against the shipped site/index.html
        tmp = site_index.with_name(".check_index.html")
        tmp.write_text(out, encoding="utf-8")
        try:
            for cmd in (
                [sys.executable, str(REPO / "scripts" / "bind_site_data.py"),
                 "--template", str(tmp),
                 "--data", str(REPO / "site" / "data" / "authority-matrix.json"),
                 "--out", str(tmp)],
                [sys.executable, str(REPO / "scripts" / "inline_site_assets.py"), str(tmp)],
            ):
                r = subprocess.run(cmd, capture_output=True, text=True)
                if r.returncode != 0:
                    print(r.stdout.strip(), r.stderr.strip())
                    return 1
            built = tmp.read_text(encoding="utf-8")
        finally:
            tmp.unlink(missing_ok=True)
        if built == site_index.read_text(encoding="utf-8"):
            print("up to date")
            return 0
        print("out of date: run python3 site/src/build_site.py")
        return 1

    site_index.write_text(out, encoding="utf-8")

    for cmd in (
        [sys.executable, str(REPO / "scripts" / "bind_site_data.py"),
         "--template", str(site_index),
         "--data", str(REPO / "site" / "data" / "authority-matrix.json"),
         "--out", str(site_index)],
        [sys.executable, str(REPO / "scripts" / "inline_site_assets.py"), str(site_index)],
    ):
        r = subprocess.run(cmd, capture_output=True, text=True)
        print(r.stdout.strip(), r.stderr.strip())
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
