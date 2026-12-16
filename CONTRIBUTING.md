# Contributing to Intervention Decisions in Recursive Self-Improvement

Thanks for helping improve this companion repository for **_Intervention Decisions in Recursive Self-Improvement: A Critical Survey of Evidence and Evaluation Designs_**.

## What belongs here

- **Corrections** to a claim, number, citation, figure caption, matrix cell, or link — include the section / table / figure / matrix cell id (e.g. `#cell-rsi010-buy-S`) and, when possible, the exact source passage.
- **Missing primary sources** that change or challenge a claim in the survey — one entry per PR, with a canonical link (arXiv `abs/`, DOI, OpenReview, or official proceedings).
- **Typos and broken links** — small PRs are welcome.

Out of scope: promotional links, unverifiable claims, and works whose only overlap is a shared keyword.

## Entry format

Match the surrounding entries exactly. In the catalog each report is listed once, with its primary source link.

- For a correction to the authority matrix: name the report, the column (`round` / `branch` / `operation` / `buy` / `content` / `adopt` / `rule`), the code, the witness passage and a primary-source locator.
- For a missing work: title, venue/status, canonical link, and the specific claim or comparison it informs.

## Pull request checklist

- [ ] The change is backed by a primary source and stays within the survey's claims.
- [ ] Entry follows the existing format and sits in the right section.
- [ ] If the evidence matrix changes, `site/data/authority-matrix.json` and the site are regenerated (`scripts/extract_matrix.py`, `scripts/bind_site_data.py`).
- [ ] Local links/anchors and images resolve; `python3 scripts/repo_audit.py . --anonymous` passes.
- [ ] Generated counts are in sync (`python3 scripts/generate_readme.py README.md site/data/blocks.json --check`).
- [ ] No author-identifying information is added while the manuscript is under anonymous review.

## Review

We aim to reply to every issue and PR within 72 hours. During anonymous review, please use issues; the maintainers will respond there. By contributing you agree that your contribution is released under the repository licence (code MIT; text CC BY 4.0).
