# Constraints & fact ledger — Intervention Decisions in Recursive Self-Improvement

> Filled before writing any README, site or teaser. Every number and claim in the repository must trace back to a row here or to `docs/paper-brief.md`.

## 1. Review status

- Manuscript status: **manuscript under review** (ACM Computing Surveys format; `Anonymous Author(s)`).
- Anonymous review: **yes**.
- May the PDF be public? **not while under anonymous review** — the manuscript PDF is not included in this repository; its button and citation placeholders are updated after acceptance.
- May code/data be public? **data & companion site: yes** (no author-identifying content); GitHub repository remains **private** until the authors decide to publish it. GitHub Pages is live (public static site) at https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/ — note the URL contains the maintainer's GitHub handle, so do not paste it into the anonymous submission; use it only after de-anonymisation or behind a custom domain.

## 2. Anonymity rules (currently active)

- [x] No names, affiliations, emails, personal homepages, ORCID, acknowledgements, funding IDs in README, site, docs, issues, workflows.
- [x] No author-identifying self-citation, and no publication-status or venue claim.
- [x] `CITATION.cff` uses `Anonymous Author(s)`; commits use a neutral author identity (`Survey Authors`).
- [x] No author metadata in generated figures/PNGs; `paper-brief.md` is generated from the anonymous manuscript.
- [x] Site has no analytics/identifying links; issues are the only feedback channel.

## 3. Fact ledger (single source of truth)

Values mirror `docs/paper-brief.md` (auto-extracted macros). Regenerate that file with `scripts/paper_brief.py` when the manuscript changes.

| Quantity | Value | Source in manuscript | Used in |
| --- | ---: | --- | --- |
| Reports examined in depth | **19** | abstract; `\CoreReports` = 17 fixed + BoxBox + MetaSkill-Evolve | README badges, hero metric, site, constraints |
| Outcome contrasts | **33** | `\OutcomeCount` | README, site |
| Research families | **25** | `\OutcomeFamilies` | README, site |
| Authority matrix | 19 reports × 7 columns | `evidence/matrix.tex` + App. B atlas | README, site, `site/data/authority-matrix.json` |
| Coded cells | **122** of 133 (`–` = 11) | `extract_matrix.py` on `main.tex` | README, site, matrix stats |
| Witness passages | **122** (all with locator + URL) | App. B `\hypertarget` entries | matrix JSON, site legend |
| Core reports · event rows | 17 · 21 | `\CoreReports`, `\EventRows` | background only |
| Rule reports · rewrite · improver · probe | 14 · 2 · 4 · 5 | `\RuleReports`, `\RewriteReports`, `\ImproverReports`, `\ProbeReports` | background only |
| Unit extracted / absent | 26 / 7 | `\UnitExtracted`, `\UnitAbsent` | data dictionary |
| Precision extracted / absent | 15 / 18 | `\PrecisionExtracted`, `\PrecisionAbsent` | data dictionary |
| Cited works · background in scope | 123 · 83 | `\CitedCount`, `\BackgroundCount` | README evidence table |
| Figures | **17** in the manuscript (`\rsiart` calls, 2026-12-18); **8** plates shipped here (Fig. 1, 2, 10, 12, 13, 15–17) | `main.tex` | README, site gallery, `assets/figures/` |
| EmbRSI positions | 1,080 assigned; 892 paid-fork later positions; 60 streams × 3 checkpoints = 180 pairs | §5.2, Table `tab:emb` | site examples, README |
| EmbRSI costs | diagnosis 5,640 steps; saves 142; net +5,498; avg 30.54 per pair | §5.2 | site examples |
| EmbRSI contrasts | C − A: −1.85 [−2.87, −1.02] at 0.75b; −0.09 [−0.28, 0.00] at b; 0.00 [0.00, 0.00] at 1.25b; B2 −0.11 [−0.34, 0.00] | §5.2, Table `tab:emb` | site examples |
| Full SIM effect | +2.36 TB4 points, 95% CI 1.05–3.68, 9/10 pairs; 10 harnesses × 10 target rounds | §5.3 | README, site |
| SC1 reassignment effect | 0.816 vs 0.713; paired difference +0.103 (95% bootstrap [0.052, 0.151]) | §4, §5 (comparison records) | background |

**Claim ceiling — allowed phrasings (keep verbatim where possible)**
- "Source checks were editorial."
- "Independent readings and reader evaluation remain outstanding."
- "An unresolved field indicates incomplete extraction or an uncertain match to the source."
- "A dash indicates no located witness at the improvement level."

**Forbidden phrasings**: "verified", "first", "only", "state-of-the-art", "proves", and any publication-status or venue claim until it is true. Do not describe the sample as exhaustive or representative: it is purposive.

## 4. Assets & licences

| Asset | Source | Licence | Record |
| --- | --- | --- | --- |
| Code / scripts | original (skill templates adapted) | MIT | `LICENSE` |
| README / site text | original | CC BY 4.0 | `LICENSE` / README |
| Figures 01–17 (8 shipped: 01, 02, 10, 12, 13, 15–17) | manuscript vector figures | as paper (CC BY 4.0 unless venue differs) | `docs/asset-provenance.md` |
| Teaser / social preview | AI base illustration + manual typography | original | `docs/teaser-prompt.md` |
| Fonts (rendered into PNG/JPG) | macOS system fonts (Avenir Next / Helvetica Neue) — not redistributed as font files | n/a | — |
| Site fonts | system font stack (`Inter`, system-ui, Noto Sans SC fallbacks) — no webfont files | n/a | — |

## 5. Owners

| Role | Who | Scope |
| --- | --- | --- |
| Maintainer / merge | Anonymous authors (maintainers) | README, site, releases, issues |
| Data / matrix | Anonymous authors | `site/data/*`, `scripts/extract_matrix.py` |
| Visual | Anonymous authors | teaser, logo, social preview, site styling |
| Issue triage | Anonymous authors | first response within 72h |
