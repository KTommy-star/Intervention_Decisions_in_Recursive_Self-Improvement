<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo/logo-dark.svg">
    <img src="assets/logo/logo.svg" width="520" alt="Intervention Decisions in Recursive Self-Improvement">
  </picture>

  # Intervention Decisions in Recursive Self-Improvement

  **When should a self-improving system generate, investigate, or redirect?**
  *A critical survey of evidence and evaluation designs.*

  [![Status](https://img.shields.io/badge/status-manuscript%20under%20review-yellow?style=flat-square)](#news)
  [![Reports](https://img.shields.io/badge/reports-19-2f6feb?style=flat-square)](#evidence-at-a-glance)
  [![Contrasts](https://img.shields.io/badge/contrasts-33-2f6feb?style=flat-square)](#evidence-at-a-glance)
  [![Families](https://img.shields.io/badge/families-25-2f6feb?style=flat-square)](#evidence-at-a-glance)
  [![Matrix](https://img.shields.io/badge/matrix-19×7%20·%20122%20cells-3A7D65?style=flat-square)](#authority-matrix)
  [![License](https://img.shields.io/badge/license-MIT%20%2B%20CC%20BY%204.0-lightgrey?style=flat-square)](#license)

  [Overview](#overview) · [Three decisions](#three-decisions) · [Examples](#where-alternatives-first-diverge) · [Authority matrix](#authority-matrix) · [Designs](#designing-the-missing-comparison) · [Cite](#citation) · [Contribute](#contributing)
</div>

![Teaser: one improvement checkpoint with a robot and an icon card splitting into three colour-coded lanes — Continue, Investigate, Redirect](assets/teaser/teaser-web.webp)

<a id="overview"></a>
## 📌 Overview

> **TL;DR** — At a checkpoint, a recursively improving system can spend its next opportunity to **continue** the incumbent direction, **investigate** by buying evidence, or **redirect** to another branch, operator, or target. We audit **19 reports** and **33 outcome contrasts** from **25 research families**, trace each commitment to where the alternatives first diverge, and show which comparisons existing evidence can—and cannot—support.

<!-- BEGIN GENERATED COUNTS -->
**19 in-depth reports · 33 outcome contrasts · 25 research families**
<!-- END GENERATED COUNTS -->

> ⚠️ **Evidence status.** Source checks were editorial; independent readings and reader evaluation remain outstanding. An unresolved field indicates incomplete extraction or an uncertain match to the source.

**What this repository contains**

| Path | What it is |
| --- | --- |
| [`site/index.html`](site/index.html) | Single-page companion site: three decisions, worked examples, the **interactive authority matrix**, unresolved questions, catalog, figure gallery, BibTeX |
| [`site/data/authority-matrix.json`](site/data/authority-matrix.json) | Machine-readable evidence matrix: 19 reports × 7 columns, 122 coded cells, each with its witness sentence, locator, source URL and mechanism id |
| [`site/data/reports.json`](site/data/reports.json) · [`site/data/blocks.json`](site/data/blocks.json) | Report catalog and generated README counts |
| [`assets/figures/`](assets/figures) | The seven illustrated figures (PNG + WebP) |
| [`docs/paper-brief.md`](docs/paper-brief.md) | Auto-extracted story atoms: abstract, contributions, outline, figure captions, numeric macros, matrix statistics |
| [`docs/constraints.md`](docs/constraints.md) · [`docs/asset-provenance.md`](docs/asset-provenance.md) · [`docs/data-dictionary.md`](docs/data-dictionary.md) | Review constraints & fact ledger · asset provenance · data dictionary |
| [`scripts/`](scripts) | Extraction, binding, README generation, link and repository audits (see [Repository scripts](#repository-scripts)) |

<a id="news"></a>
## 📢 News

- **2026-12-16** — **v0.1 anonymous release**: repository scaffold, machine-readable authority matrix (19 reports × 7 columns; 122 coded cells), single-page companion site, and seven illustrated figures. Manuscript under review (Anonymous Author(s)).
- **2026-12-16** — Paper brief and figures synced from the current manuscript (`docs/paper-brief.md`, `assets/figures/`).

<a id="three-decisions"></a>
## 🧭 Three decisions at a checkpoint

Classify the expenditure by the opportunity it buys at the declared level. The same program can occupy several roles; a commitment is joint when operation and target are chosen together.

| Pillar | Definition | The question it poses |
| --- | --- | --- |
| **Continue** | Gives the declared incumbent direction another opportunity. | Does choosing a recipient settle the next expenditure? In HGM a supplied gate chooses expansion or evaluation before any parent sampler acts. |
| **Investigate** | Commits resources to obtaining or inspecting evidence before a further decision. | What does diagnosis displace, and who can still respond after payment? A paid snapshot fixes a history that must remain variable when evaluating purchase. |
| **Redirect** | Commits resources to another branch, operator, target or mechanism at the declared level. | What transfers, and when must recovery be timed? Inheritance depends on the object, its use, and its recovery cost. |

![Figure 1: three commitments at an improvement checkpoint](assets/figures/fig01-decision-commitments.webp)

<a id="evidence-at-a-glance"></a>
## 📊 Evidence at a glance

| Quantity | Value |
| --- | ---: |
| Reports examined in depth | **19** |
| Outcome contrasts synthesized | **33** |
| Research families | **25** |
| Authority matrix | 19 reports × 7 columns · **122 coded cells** (of 133; `–` = no located witness) |
| Witness passages | **122**, each with a primary-source locator |
| Cited works · background in scope | 123 · 83 |
| Illustrative figures | 7 |

<a id="where-alternatives-first-diverge"></a>
## 🔬 Where alternatives first diverge

1. **HGM — who spends?** A supplied gate chooses expand or evaluate before any parent sampler picks a target. The proposed first-tie experiment overrides that gate once, preserves the target rules, resumes the same controller and scores both branches at one deadline.
2. **EmbRSI — the price of diagnosis.** Buying a diagnosis consumes steps a repair could have used. Across 1,080 assigned positions (180 stream–checkpoint pairs), the paid route at budget *b* spends 5,640 steps on diagnosis and saves 142 elsewhere (net +5,498); the paid fork covers 892 later positions. C − A = −1.85 [−2.87, −1.02] at 0.75*b*; −0.09 [−0.28, 0.00] at *b*.
3. **Full SIM — the cost of restoration.** Across ten independently evolved coding harnesses and ten target rounds with matched candidate budgets, importing structured records and updating them yields **+2.36** held-out TB4 points (95% CI 1.05–3.68; 9/10 pairs). Net recovery after charging failed loads under a common pre-load deadline remains unresolved.

<a id="authority-matrix"></a>
## 🧱 Authority matrix

Rows are the 19 intensive reports; columns record who holds authority at each commitment: `round`, `branch`, `operation`, `buy`, `content`, `adopt`, `rule`. Every symbol in the interactive matrix links to its witness passage.

| Code | Meaning |
| --- | --- |
| **T** | prescribed schedule |
| **C** | constraint or mandatory operation |
| **S** | supplied rule selecting between alternatives |
| **A** | agent or learned policy with discretion |
| **E** | rule authored during search |
| **H** | experimenter |
| **V** | later invocation of an edited rule |
| **X** | task-level operation |
| `–` | no located witness at the improvement level |

![Authority matrix preview: 19 reports by 7 authority columns with coded cells](docs/screenshots/authority-matrix.png)

Open [`site/index.html`](site/index.html) for the clickable version — click any code to read its witness sentence, locator and mechanism id; deep links mirror the PDF hyperlinks (`#cell-<key>-<col>-<CODE>`). The underlying data is in [`site/data/authority-matrix.json`](site/data/authority-matrix.json).

<a id="designing-the-missing-comparison"></a>
## 🧩 Designing the missing comparison

Each design starts where two feasible plans first diverge, charges both arms for the opportunity they consume, and reads its estimand at the gate—not at a convenient downstream score.

- **Locate the point where another measurement beats generation.** Enroll the first opportunity with both expenditures available; assign one measurement or one expansion; resume the same controller and compare returns at a common deadline. Without override authority the comparison may be infeasible.
- **Separate the opportunity lost from the response gained.** Compare direct action with both masked and visible paid routes; vary the allowance around the cost of one feasible response; choose the purchase policy by its net return. Track lost actions and responsive readers.
- **Price restoration under interference.** Pair source and empty stores on the same exogenous task sequences under identical target retrieval and writing rules. Without failed-load records, restrict the result to successful transfers; start before loading and record which entries are displaced.
- **At one save, compare affordable actions.** Compare continuation, a paid probe with a prespecified response, and switching; or compare activation now versus after one incumbent round with a declared fallback. Retain lost activation opportunities.

<a id="unresolved"></a>
## ❓ What remains unresolved

- **Net recovery with failed loads under a common pre-load deadline** remains unresolved in the evidence reviewed.
- **Whether source-record initialization alone is identified** for Full SIM: imported records and later writes are combined in the reported program.
- **Independent reader evaluation** of the decision worksheet: no independent readings are available yet.
- **Editorial scope.** The sample is purposive; an undocumented permission remains unknown, and first-use judgments apply only to the specified objects and versions.

<a id="figures"></a>
## 🗂️ Figures

All seven figures are available in [`assets/figures/`](assets/figures) (PNG for documents, WebP for the web) and in the [companion site gallery](site/index.html#catalog).

1. [Three commitments at an improvement checkpoint](assets/figures/fig01-decision-commitments.png) — `decision-commitments`
2. [Two routes from an edit to a later improvement decision](assets/figures/fig02-recursive-dependency.png) — `fig02-recursive-dependency`
3. [HGM separates dispatch from target selection](assets/figures/fig03-hgm-dispatch.png) — `hgm-dispatch`
4. [EmbRSI comparisons start before purchase or at a paid snapshot](assets/figures/fig04-embrsi-enrollment.png) — `embrsi-enrollment`
5. [Proposed Full SIM comparisons](assets/figures/fig05-sim-restoration.png) — `sim-restoration`
6. [Units of retrieval, screening, authority coding and outcome synthesis](assets/figures/fig06-evidence-collections.png) — `evidence-collections`
7. [Checkpoint contrast: affordable actions at one save](assets/figures/fig07-checkpoint-design.png) — `checkpoint-design`

<a id="repository-scripts"></a>
## 🛠️ Repository scripts

```bash
python3 scripts/paper_brief.py main.tex --out docs/paper-brief.md            # story atoms + fact ledger (macros)
python3 scripts/extract_matrix.py main.tex --out site/data/authority-matrix.json   # LaTeX anchors -> JSON (+ --check)
python3 scripts/bind_site_data.py --template site/index.html --data site/data/authority-matrix.json --out site/index.html
python3 scripts/generate_readme.py README.md site/data/blocks.json --check  # generated counts stay in sync
python3 scripts/repo_audit.py . --anonymous                                 # first screen / links / metadata / anonymity
python3 scripts/check_links.py README.md site/index.html                    # external links (badge hosts skipped)
```

The manuscript source lives in the authors' LaTeX repository; [`docs/paper-brief.md`](docs/paper-brief.md) and [`site/data/authority-matrix.json`](site/data/authority-matrix.json) are generated from it and checked in.

<a id="citation"></a>
## 👍 Citation

```bibtex
@misc{anonymous2026intervention,
  title  = {Intervention Decisions in Recursive Self-Improvement:
            A Critical Survey of Evidence and Evaluation Designs},
  author = {Anonymous Author(s)},
  year   = {2026},
  note   = {Manuscript under review}
}
```

The citation will be updated with author names and venue details upon acceptance. See [`CITATION.cff`](CITATION.cff).

<a id="contributing"></a>
## 🤝 Contributing

- **Corrections** — open an issue with the section, figure or matrix cell you are challenging and the exact source passage.
- **Missing work** — one entry per PR, primary-source links only, following the format of the catalog.
- **Structure** — open an issue before large reorganisations.

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the full rules. During anonymous review, please use issues only.

<a id="license"></a>
## 🏷️ License

Code: **MIT** (see [`LICENSE`](LICENSE)). Text and figures: **CC BY 4.0** unless the venue's terms require otherwise upon publication.

> **Evidence status.** Source checks were editorial; independent readings and reader evaluation remain outstanding.
