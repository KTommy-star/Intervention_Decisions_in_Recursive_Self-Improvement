# Constraints & fact ledger — Intervention Decisions in Recursive Self-Improvement

> Filled before writing any README, site or teaser. Every number and claim in the repository must trace back to a row here or to `docs/paper-brief.md`.

## 1. Review status

- Manuscript status: **manuscript under review** (ACM Computing Surveys format).
- Authors: **Guohao Huo** (School of Computer Science, Peking University; HKUST(GZ)) and **Junxin Kong** (University of Electronic Science and Technology of China) contributed equally; Guohao Huo is the project lead; **Yimeng Zhong**, **Yutao Yue** and **Jintai Chen** (HKUST(GZ)); **Hao Tang** (School of Computer Science, Peking University), corresponding author.
- May the PDF be public? **not while under review** — the manuscript PDF is not included in this repository; its button and citation placeholders are updated after acceptance.
- May code/data be public? **yes** — data & companion site are public, at https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/.

## 2. Author metadata rules

- [x] Author names, order, and affiliations mirror the manuscript author block: Huo (PKU; HKUST(GZ)), Kong (UESTC), Zhong (HKUST(GZ)), Yue (HKUST(GZ)), Chen (HKUST(GZ)), Tang (School of Computer Science, Peking University).
- [x] `CITATION.cff`, README citation, site meta tags, and `LICENSE` use the same names.
- [x] No publication-status or venue claim.
- [x] No author metadata in generated figures/PNGs; `paper-brief.md` mirrors the manuscript.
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
| Distinct works cited (article + supplement) · contextual sources | 348 · 225 | `\BibliographyCount`, `\ContextCount` (Edition 47) | `docs/paper-brief.md` |
| Figures | **23** in the manuscript (`\rsiart` calls, Edition 47, 2026-12-22); **19** plates shipped here (Fig. 1–5, 7, 8, 10, 11–21) | `main.tex` | README, site gallery, `assets/figures/` |
| Overview film | 2 min 30 s · 960×544 · H.264 Main + AAC · 18.4 MB · poster frame at 0.6 s | `assets/video/promo.mp4` (site copy `site/assets/video/promo.mp4`) | README, site `#film` band |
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
| Figures 01–21 (19 shipped: 01–05, 07, 08, 10–21) | manuscript vector figures | as paper (CC BY 4.0 unless venue differs) | `docs/asset-provenance.md` |
| Teaser / social preview | AI base illustration + manual typography | original | `docs/teaser-prompt.md` |
| Fonts (rendered into PNG/JPG) | macOS system fonts (Avenir Next / Helvetica Neue) — not redistributed as font files | n/a | — |
| Site fonts | system font stack (`Inter`, system-ui, Noto Sans SC fallbacks) — no webfont files | n/a | — |

## 5. Owners

| Role | Who | Scope |
| --- | --- | --- |
| Maintainer / merge | Guohao Huo (project lead) | README, site, releases, issues |
| Data / matrix | Junxin Kong | `site/data/*`, `scripts/extract_matrix.py` |
| Visual | Guohao Huo | teaser, logo, social preview, site styling |
| Issue triage | Hao Tang (corresponding) | first response within 72h |
