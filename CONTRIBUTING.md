# Contributing to Intervention Decisions in Recursive Self-Improvement

Thank you for contributing to the companion repository and evidence atlas for ***Intervention Decisions in Recursive Self-Improvement: A Critical Survey of Evidence and Evaluation Designs***.

## Scope of Contributions

- **Matrix & Passage Corrections:** Challenges or refinements to a coded authority cell, witness passage, quantitative estimate, citation, or figure caption. Please specify the section, table, figure, or matrix cell identifier (e.g., `#cell-rsi010-buy-S`) alongside the exact primary-source locator.
- **Additional Primary Comparisons:** Primary empirical studies that test an intervention decision (`Continue`, `Investigate`, or `Redirect`) or inform one of the five evaluation estimands (`E1`–`E5`). Submit one primary report per issue or pull request with a canonical identifier (`arXiv`, `DOI`, `OpenReview`, or proceedings URL).
- **Reproducibility & Hygiene Fixes:** Improvements to the extraction scripts, schema definitions, or broken links.

*Out of scope:* Promotional links, unverified claims without primary-source passages, or works that share only surface keywords without a traceable improvement-level dependency or comparison design.

## Entry & Coding Conventions

- **Authority Matrix Revisions:** Name the report, the operational column (`round` · `branch` · `operation` · `buy` · `content` · `adopt` · `rule`), the proposed authority code (`T`, `C`, `S`, `A`, `E`, `H`, `V`, `X`), the verbatim witness action/alternatives, and the exact algorithm or section locator.
- **Outcome Contrast Nominations:** Specify the starting population/enrollment boundary, the compared alternatives, the resource allowance or horizon, the external endpoint, the replication unit, and the uncertainty statistic (distinguishing paired differences from within-arm dispersion).

## Verification Checklist

- [ ] Every claim or coding change is backed by a verbatim primary-source locator and remains within the survey's methodological claim ceiling (`docs/constraints.md`).
- [ ] If `main.tex` or the authority matrix changes, `site/data/authority-matrix.json` and `site/index.html` are regenerated (`scripts/extract_matrix.py`, `scripts/bind_site_data.py`, `scripts/inline_site_assets.py`).
- [ ] Generated blocks in `README.md` are synchronized (`python3 scripts/generate_readme.py README.md site/data/blocks.json --check`).
- [ ] Repository hygiene and anonymity checks pass (`python3 scripts/repo_audit.py . --anonymous`).
- [ ] No author-identifying metadata is introduced while the manuscript remains under double-blind review.

## Review Protocol

While the manuscript is under anonymous review, please submit corrections and nominations via **GitHub Issues**. By contributing, you agree that your contribution is licensed under the repository terms (code under **MIT**; text and structured data under **CC BY 4.0**).
