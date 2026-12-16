<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo/logo-dark.svg">
    <img src="assets/logo/logo.svg" width="520" alt="Intervention Decisions in Recursive Self-Improvement">
  </picture>

  # Intervention Decisions in Recursive Self-Improvement

  **When should a self-improving system generate, investigate, or redirect?**
  *A critical survey of evidence and evaluation designs.*

  **English** · [简体中文](README.zh-CN.md)

  <a href="assets/readme/masthead.svg" title="Open full size" target="_blank" rel="noopener">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/masthead-dark.svg">
    <img src="assets/readme/masthead.svg" width="100%" alt="A critical survey · manuscript under review · 19 reports · 33 outcome contrasts · 25 research families · 122 coded cells">
  </picture>
  </a>

  [![Status](https://img.shields.io/badge/status-manuscript%20under%20review-yellow?style=flat-square)](#news)
  [![Website](https://img.shields.io/badge/website-live-2F7A63?style=flat-square&logo=githubpages&logoColor=white)](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/)
  [![License](https://img.shields.io/badge/license-MIT%20%2B%20CC%20BY%204.0-lightgrey?style=flat-square)](#license)
  [![PRs](https://img.shields.io/badge/PRs-welcome-2F7A63?style=flat-square)](#contributing)

  [**Live site ↗**](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/) · [Overview](#overview) · [Decisions](#01--three-ways-to-spend-the-next-opportunity) · [Examples](#02--where-the-alternatives-first-diverge) · [Matrix](#03--the-authority-matrix) · [Designs](#05--designing-the-missing-comparison) · [Cite](#08--citation)

  <br>

  [![Teaser: one improvement checkpoint with a robot and an icon card splitting into three colour-coded lanes — Continue, Investigate, Redirect](assets/teaser/teaser-web.webp)](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/)
</div>

<a id="overview"></a>
## Overview

> **TL;DR** — At a checkpoint, a recursively improving system can spend its next opportunity to **continue** the incumbent direction, **investigate** by buying evidence, or **redirect** to another branch, operator, or target. We audit **19 reports** and **33 outcome contrasts** from **25 research families**, trace each commitment to where the alternatives first diverge, and show which comparisons existing evidence can—and cannot—support.

<!-- BEGIN GENERATED COUNTS -->
**19 in-depth reports · 33 outcome contrasts · 25 research families**
<!-- END GENERATED COUNTS -->

<p align="center">
  <a href="assets/readme/stats.svg" title="Open full size" target="_blank" rel="noopener">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/stats-dark.svg">
    <img src="assets/readme/stats.svg" width="92%" alt="19 in-depth reports · 33 outcome contrasts · 25 research families · 122 of 133 coded cells">
  </picture>
  </a>
</p>

> ⚠️ **Evidence status.** Source checks were editorial; independent readings and reader evaluation remain outstanding. An unresolved field indicates incomplete extraction or an uncertain match to the source.

**What is in this repository**

| | |
| --- | --- |
| [**Live site ↗**](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/) · [`site/index.html`](site/index.html) | **Interactive companion site** (GitHub Pages, EN / 中文): three decisions → worked-example stage → the 19 × 7 authority matrix (filter, search, witness drawer, `#cell-…` deep links) → evidence at a glance → designs → open questions → catalog & plates |
| [`site/data/authority-matrix.json`](site/data/authority-matrix.json) | The evidence matrix as data: **122 coded cells**, each with its witness sentence, locator, source URL and mechanism id |
| [`assets/figures/`](assets/figures) · [`assets/teaser/`](assets/teaser) · [`assets/readme/`](assets/readme) | Seven illustrated plates (PNG + WebP), teaser, social card, logo, and the README vector boards (light + dark variants) |
| [`docs/paper-brief.md`](docs/paper-brief.md) | Auto-extracted story atoms: abstract, contributions, outline, figure captions, numeric macros, matrix statistics |
| [`docs/constraints.md`](docs/constraints.md) · [`docs/asset-provenance.md`](docs/asset-provenance.md) · [`docs/data-dictionary.md`](docs/data-dictionary.md) | Fact ledger & anonymity rules · asset provenance · data dictionary |
| [`scripts/`](scripts) | `paper_brief.py` · `extract_matrix.py` · `bind_site_data.py` · `inline_site_assets.py` · `generate_readme.py` · `repo_audit.py` · `check_links.py` |

<a id="news"></a>
### News

- **2026-12-16** — **v0.1 anonymous release**: repository, machine-readable authority matrix (19 × 7; 122 cells), illustrated plates, and teaser.
- **2026-12-16** — **v0.4 — live site**: deployed to GitHub Pages (static, no server) at [`ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/`](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/) — clean directory URL, no `index.html` in the address.
- **2026-12-16** — **v0.3.2 self-contained single file**: `site/index.html` embeds every image as a data URI (~2 MB) so the page renders even in preview panels that serve only the HTML file; image links, lightbox, witness drawer and JSON download work from the lone file too.
- **2026-12-16** — **v0.3.1 readability**: every README image now opens full size on click (2× table screenshot via the large-type matrix board); the site matrix gets larger type (16 px rows, 33 px chips) and figures become real links with a zoom badge.
- **2026-12-16** — **v0.3 figure-native redesign**: the site now sits on the same white paper field, cream cards, navy ink outlines and soft sea-green / amber / clay washes as the manuscript plates; interactive stage, matrix explorer, family-sensitivity widget, figure lightbox, and EN / 中文 switching.
- **2026-12-16** — **v0.2 site redesign**: worked-example stage, interactive matrix explorer, family-sensitivity widget and figure lightbox. Manuscript under review (Anonymous Author(s)).

<a id="01--three-ways-to-spend-the-next-opportunity"></a>
## 01 — Three ways to spend the next opportunity

Classify the expenditure by the opportunity it buys at the declared level. The same program can occupy several roles; a commitment is joint when operation and target are chosen together.

<p align="center">
  <a href="assets/readme/board-decisions.svg" title="Open full size" target="_blank" rel="noopener">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/board-decisions-dark.svg">
    <img src="assets/readme/board-decisions.svg" width="100%" alt="Three ways to spend the next opportunity: Continue, Investigate, Redirect">
  </picture>
  </a>
</p>

| Pillar | The commitment | The question it poses |
| --- | --- | --- |
| ![Continue](https://img.shields.io/badge/CONTINUE-2F7A63?style=for-the-badge) | Gives the declared incumbent direction another opportunity. | Does choosing a recipient settle the next expenditure? In HGM a supplied gate chooses expansion or evaluation before any parent sampler acts. |
| ![Investigate](https://img.shields.io/badge/INVESTIGATE-A8762A?style=for-the-badge) | Commits resources to obtaining or inspecting evidence before a further decision. | What does diagnosis displace, and who can still respond after payment? A paid snapshot fixes a history that must remain variable when evaluating purchase. |
| ![Redirect](https://img.shields.io/badge/REDIRECT-AC594C?style=for-the-badge) | Commits resources to another branch, operator, target or mechanism at the declared level. | What transfers, and when must recovery be timed? Inheritance depends on the object, its use, and its recovery cost. |

![Figure 1: three commitments at an improvement checkpoint](assets/figures/fig01-decision-commitments.webp)](assets/figures/fig01-decision-commitments.png)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
    <img src="assets/readme/divider.svg" width="86%" alt="section divider">
  </picture>
</p>

<a id="02--where-the-alternatives-first-diverge"></a>
## 02 — Where the alternatives first diverge

| Worked example | First divergence | What the numbers say |
| --- | --- | --- |
| **HGM — who spends?** | The supplied gate commits the opportunity *before* any parent sampler acts. | Gate rule: expand iff `N_t^α ≥ \|T_t\|`, else evaluate. The first-tie design forces one expansion vs one evaluation at a common deadline. |
| **EmbRSI — the price of diagnosis** | Before purchase — or at a paid snapshot. | 1,080 assigned positions · 892 paid-fork positions · at budget *b*: 5,640 diagnostic steps, 142 saved (net +5,498) · C − A = −0.09 [−0.28, 0.00] |
| **Full SIM — the cost of restoration** | Before loading: starting after the load drops failed restores and recovery cost. | 10 harnesses × 10 target rounds · **+2.36** held-out TB4 points (95% CI 1.05–3.68; 9/10 pairs) · net recovery with failed loads remains unresolved |

<a id="03--the-authority-matrix"></a>
## 03 — The authority matrix

**19 reports × 7 columns** (round · branch · operation · buy · content · adopt · rule) · **122 coded cells** of 133 · **122 witness passages**, each with a primary-source locator.

<p align="center">
  <a href="docs/screenshots/authority-matrix-2x.png" title="Open the full 19 × 7 matrix table (2× PNG)" target="_blank" rel="noopener">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/readme/board-matrix-dark.svg">
      <img src="assets/readme/board-matrix.svg" width="100%" alt="Authority matrix preview: six reports by seven authority columns with coded cells — click to open the full 19 × 7 table">
    </picture>
  </a>
</p>

The figure above shows six of the nineteen reports — **click it to open the full 19 × 7 table at 2×** ([`authority-matrix-2x.png`](docs/screenshots/authority-matrix-2x.png)). The filterable, clickable explorer is live at [`ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/`](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/).

| Code | Meaning | Code | Meaning |
| --- | --- | --- | --- |
| **T** | prescribed schedule | **E** | rule authored during search |
| **C** | constraint or mandatory operation | **H** | experimenter |
| **S** | supplied rule selecting between alternatives | **V** | later invocation of an edited rule |
| **A** | agent or learned policy with discretion | **X** | task-level operation |

A dash `–` means no located witness at the improvement level. In the interactive version, highlight a code, search reports, and click any cell to read its witness passage and locator; deep links mirror the PDF hyperlinks (`#cell-<key>-<col>-<CODE>`). Data: [`site/data/authority-matrix.json`](site/data/authority-matrix.json).

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
    <img src="assets/readme/divider.svg" width="86%" alt="section divider">
  </picture>
</p>

<a id="04--what-the-evidence-establishes"></a>
## 04 — What the evidence establishes

- **Selecting a recipient does not settle the next expenditure.** In HGM, authorization precedes the parent draw; other controllers choose operation and target together, and admission may be a separate decision.
- **Diagnosis displaces work — and changes who can still respond.** Measuring more leaves less training; paying for evidence can prevent a later task from starting; a paid snapshot already incorporates the lost opportunity.
- **Inheritance depends on the object, its use and its recovery cost.** MemEvolve's inner store starts empty; Full SIM's records arrive and keep changing; MedRSI registration makes a tool callable by later tools.
- **Behavior on shared inputs is not deployment return.** An observed action is evidence about behavior; a deployed action can change which inputs occur next — for ranking, diagnosis response and skill retrieval alike.
- **Single-family sensitivity (§4.5).** Removing CoEvo-RSI loses the training-displacement, frozen-judge and host-replay comparisons; without EmbRSI the shared paid fork and missed starts disappear; removing SIM removes the paired program gain.

<a id="05--designing-the-missing-comparison"></a>
## 05 — Designing the missing comparison

| | Design | What it holds fixed, and what it charges |
| --- | --- | --- |
| **D1** | **Dispatch at an authorized gate** | Enroll the first tie; override the gate once (one expansion vs one evaluation), keep target rules and controller, score at a common deadline. Needs override authority before dispatch. |
| **D2** | **Information purchase** | Compare direct action with both masked and visible paid routes; vary allowance around the cost of one feasible response; choose by net return; track displaced actions and responsive readers. |
| **D3** | **Initialization and restoration** | Pair source and empty stores on the same exogenous tasks under identical retrieval and writing rules; start before loading and keep failed-load records. |
| **D4** | **At one save, compare affordable actions** | Continuation vs a paid probe with a prespecified response vs switching; or activation now vs after one incumbent round with a declared fallback. Retain lost activation opportunities. |

![Figure 7: checkpoint contrast design](assets/figures/fig07-checkpoint-design.webp)](assets/figures/fig07-checkpoint-design.png)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
    <img src="assets/readme/divider.svg" width="86%" alt="section divider">
  </picture>
</p>

<a id="06--what-remains-unresolved"></a>
## 06 — What remains unresolved

- **Net recovery with failed loads under a common pre-load deadline** remains unresolved in the evidence reviewed.
- **Whether source-record initialization alone is identified** for Full SIM: imported records and later writes are combined in the reported program.
- **Independent reader evaluation** of the decision worksheet: no independent readings are available yet.
- **Editorial scope.** The sample is purposive; an undocumented permission remains unknown, and first-use judgments apply only to the specified objects and versions.

<p align="center">
  <a href="assets/readme/quote-card.svg" title="Open full size" target="_blank" rel="noopener">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/quote-card-dark.svg">
    <img src="assets/readme/quote-card.svg" width="100%" alt="Intervene where the alternatives first diverge, and follow the later choices that divergence can change. §6.3">
  </picture>
  </a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
    <img src="assets/readme/divider.svg" width="86%" alt="section divider">
  </picture>
</p>

<a id="07--catalog"></a>
## 07 — Catalog of the 19 intensive reports

<details>
<summary><b>Expand the 19 reports (codes by authority column · primary source)</b></summary>

| # | Report | Codes by column | Source |
| ---: | --- | --- | --- |
| 01 | **Red Queen GM** | round T/C · branch S · buy S · content S · adopt S | [source](https://arxiv.org/abs/2606.26294v3) |
| 02 | **SEAL** | round T/A · branch C · buy C · adopt S | [source](https://arxiv.org/abs/2506.10943v2) |
| 03 | **Self-Rewarding LM** | round T/S · branch C · buy C · adopt S | [source](https://arxiv.org/abs/2401.10020v1) |
| 04 | **Promptbreeder** | round T/H · branch S · operation S · buy C · adopt C | [source](https://arxiv.org/abs/2309.16797) |
| 05 | **Darwin GM** | round T/C · branch C/S · buy C/S/A · content A · adopt S | [source](https://arxiv.org/abs/2505.22954v3) |
| 06 | **Huxley GM** | round C · branch S · buy S · content S · adopt S | [source](https://arxiv.org/abs/2510.21614v1) |
| 07 | **Hyperagents** | round T/C · branch S/E · buy C/A · content A · adopt S · rule V | [source](https://arxiv.org/abs/2603.19461v2) |
| 08 | **Mendel GM** | round C · branch S · operation S · buy S · content S · adopt S | [source](https://arxiv.org/abs/2608.07645) |
| 09 | **STOP** | round T/E · branch E · operation E · buy E · adopt S/E · rule V | [source](https://arxiv.org/abs/2310.02304) |
| 10 | **SICA** | round T/A · branch S · operation A · buy A · content A · adopt C | [source](https://arxiv.org/abs/2504.15228v2) |
| 11 | **Gödel Agent** | round A · operation A · buy A · content A · adopt A | [source](https://arxiv.org/abs/2410.04444v4) |
| 12 | **Skill∞** | round C/A · branch A · buy C/A · content A · adopt S/E · rule V | [source](https://arxiv.org/abs/2610.35434v1) |
| 13 | **EvoAlloc** | round T · branch S · buy S/A/E · adopt S · rule V | [source](https://arxiv.org/abs/2610.12086v1) |
| 14 | **Self-referential matrix** | round T · branch C · buy C · adopt C | [source](https://proceedings.mlr.press/v162/irie22b.html) |
| 15 | **Self-referential learner** | round T · branch S · buy C · adopt S | [source](https://openreview.net/pdf?id=WAcLlCixQP7) |
| 16 | **EPOCH** | round T/S · branch S · operation S · buy C · adopt S | [source](https://arxiv.org/abs/2610.17379v1) |
| 17 | **RecurIR** | round C · buy C · content A · adopt S | [source](https://arxiv.org/abs/2611.18006v1) |
| 18 | **MetaSkill-Evolve** | round T/C/S · branch S/A · buy A · content S/A · adopt S | [source](https://arxiv.org/abs/2607.05297v1) |
| 19 | **BoxBox** | round T/S/A · branch X · buy X · content X · adopt S/A | [source](https://arxiv.org/abs/2611.09218v3) |
</details>

<a id="08--citation"></a>
## 08 — Citation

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
## Contributing

- **Corrections** — open an issue naming the section, figure, or matrix cell (e.g. `#cell-rsi010-buy-S`) and the exact source passage.
- **Missing work** — one entry per PR, primary-source links only, following the catalog format.
- **Matrix changes** — regenerate `site/data/authority-matrix.json` and the site (`scripts/extract_matrix.py`, `scripts/bind_site_data.py`, `scripts/inline_site_assets.py`).

See [`CONTRIBUTING.md`](CONTRIBUTING.md). During anonymous review, please use issues only.

<a id="license"></a>
## License

Code **MIT** ([`LICENSE`](LICENSE)) · text and figures **CC BY 4.0** unless venue terms require otherwise upon publication.

> **Evidence status.** Source checks were editorial; independent readings and reader evaluation remain outstanding.
