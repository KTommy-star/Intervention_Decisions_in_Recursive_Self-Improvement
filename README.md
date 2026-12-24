<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo/logo-dark.svg">
    <img src="assets/logo/logo.svg" width="560" alt="Intervention Decisions in Recursive Self-Improvement">
  </picture>

  # Intervention Decisions in Recursive Self-Improvement

  **Should a recursively self-improving system generate another candidate, buy diagnostic evidence, or change direction?**
  *A critical survey of causal identification, operation-level authority, and counterfactual evaluation designs.*

  <a href="assets/readme/masthead.svg" title="Open full size" target="_blank" rel="noopener">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/masthead-dark.svg">
    <img src="assets/readme/masthead.svg" width="100%" alt="A critical survey · manuscript under review · 19 reports · 33 outcome contrasts · 25 research families · 122 coded cells">
  </picture>
  </a>

  [![Status](https://img.shields.io/badge/status-manuscript%20under%20review-yellow?style=flat-square)](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/) [![Film](https://img.shields.io/badge/overview%20film-2%3A30-AC594C?style=flat-square)](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/#film) [![Website](https://img.shields.io/badge/companion%20site-live-2F7A63?style=flat-square&logo=githubpages&logoColor=white)](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/) [![Dataset](https://img.shields.io/badge/evidence%20atlas-122%20coded%20cells-172444?style=flat-square)](site/data/authority-matrix.json) [![License](https://img.shields.io/badge/license-MIT%20%2B%20CC%20BY%204.0-lightgrey?style=flat-square)](#10--license) [![PRs](https://img.shields.io/badge/issues%20%26%20PRs-welcome-2F7A63?style=flat-square)](#09--contributing)

  [**Interactive Companion Site ↗**](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/) · [Abstract](#overview) · [01 Taxonomy](#01--three-ways-to-spend-the-next-opportunity) · [02 Identification Boundaries](#02--where-the-alternatives-first-diverge) · [03 Authority Matrix](#03--the-authority-matrix) · [04 Evidence Synthesis](#04--what-the-evidence-establishes) · [05 Counterfactual Designs](#05--designing-the-missing-comparison) · [06 Open Problems](#06--what-remains-unresolved) · [07 Catalog](#07--catalog) · [08 Citation](#08--citation) · [09 Contributing](#09--contributing) · [10 License](#10--license)
</div>

<p align="center">
  <a href="https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/" title="Open the interactive companion site">
    <img src="assets/teaser/teaser-web.webp" width="100%" alt="Teaser: an improvement checkpoint branching into three resource commitments — Continue, Investigate, and Redirect">
  </a>
</p>

<p align="center">
  <a href="https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/#film" title="Play the 2 min 30 s overview film on the companion site">
    <img src="assets/video/promo-poster-play.webp" width="100%" alt="Overview film: the RSI robot beside the manuscript title — Intervention Decisions in Recursive Self-Improvement: A Critical Survey of Evidence and Evaluation">
  </a>
</p>
<p align="center">
  <a href="https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/#film"><b>▶ Watch the 2 min 30 s overview film</b></a> · <a href="assets/video/promo.mp4">Download the MP4 (18 MB)</a>
</p>

<a id="overview"></a>
## Abstract & Overview

> **TL;DR** — At any improvement checkpoint, a recursively self-improving (RSI) system must allocate its next unit of budget among three competing commitments: **continuing** the incumbent trajectory, **investigating** to acquire diagnostic evidence, or **redirecting** resources to an alternative branch, operator, or memory state. We conduct an intensive operation-level audit of **19 primary reports** (coding **122 authority cells** with verbatim primary-source witnesses) and synthesize **33 experimental outcome contrasts** across **25 research families**. We show that standard whole-run ablations and post-payment comparisons frequently confound resource authorization with target selection, diagnostic price with information disclosure, and state initialization with ongoing adaptation—and we formulate the minimal counterfactual designs required to identify each intervention where the alternatives first diverge.

<!-- BEGIN GENERATED COUNTS -->
**19 in-depth reports · 33 outcome contrasts · 25 research families**
<!-- END GENERATED COUNTS -->

<p align="center">
  <a href="assets/readme/stats.svg" title="Open full size" target="_blank" rel="noopener">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/stats-dark.svg">
    <img src="assets/readme/stats.svg" width="100%" alt="19 in-depth reports · 33 outcome contrasts · 25 research families · 122 of 133 coded cells">
  </picture>
  </a>
</p>

### Core Contributions

1. **Authorization vs. Target Selection & Adoption (§3, §4.1).** Whole-search parent-selection ablations (e.g., archive sampling vs. greedy expansion in Darwin Gödel Machine) presuppose that an expansion has already been funded. In systems like the Huxley Gödel Machine (HGM), an outer progressive-widening gate commits the budget to expansion or evaluation *before* any parent sampler acts; in MedRSI, probation thresholds govern both tool admission and downstream construction dependencies. Our operation-level taxonomy and $19 \times 7$ authority matrix separate who authorizes an expenditure from who selects its recipient.
2. **Diagnostic Purchase vs. Information Disclosure (§4.2, §5.2).** Acquiring diagnostic evidence consumes budget that could otherwise fund candidate generation or repair, and changes which downstream components remain able to respond. We formally distinguish three estimands: the net deployment return to *purchasing* a diagnostic (enrolled prior to payment), the effect of *disclosing* evidence throughout a paid route, and the conditional effect of *revealing vs. masking* an observation at an already-paid snapshot.
3. **State Inheritance, Continual Writing & Costed Recovery (§4.3, §5.3).** Observed gains from memory or archive transfer often bundle initial imported records with continued target-run writes and selective retrieval (as in Full SIM and ProcStream-RSI). We show how to decompose destination effects, warm-start initialization, and ongoing storage updates, and demonstrate why net recovery must be timed from *before* loading while retaining failed transfers in the denominator.

> **Methodological & Editorial Scope.** This is a purposive critical survey. Source checks were editorial; independent readings and reader evaluation remain outstanding. An unresolved field indicates incomplete extraction or an uncertain match to the source.

<a id="resources"></a>
### Companion Artifacts & Repository Structure

| Artifact | Description | Access |
| --- | --- | --- |
| **Interactive Companion Site** | Filterable $19 \times 7$ authority matrix with verbatim witness drawer, side-by-side counterfactual stage, single-family sensitivity explorer, and high-resolution plates | [Launch Site ↗](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/) |
| **Overview Film (2:30)** | Animated walkthrough of the three commitments — Continue, Investigate, Redirect — with the manuscript plates and headline numbers; MP4 and poster frame included | [Watch ↗](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/#film) · [`promo.mp4`](assets/video/promo.mp4) |
| **Authority Matrix Dataset** | Machine-readable evidence atlas: 19 reports $\times$ 7 decision columns, 122 coded cells with witness passages, primary-source locators, URLs, and mechanism IDs | [`authority-matrix.json`](site/data/authority-matrix.json) |
| **Report Summary Index** | Per-report aggregation of coded columns, authority histograms, and canonical publication links | [`reports.json`](site/data/reports.json) |
| **Manuscript Brief & Macro Ledger** | Automated extraction of manuscript sections, figure captions, and exact LaTeX count macros | [`docs/paper-brief.md`](docs/paper-brief.md) |
| **Constraints & Claim Ceiling** | Anonymity protocol, single-source-of-truth fact ledger, and permitted methodological claims | [`docs/constraints.md`](docs/constraints.md) |
| **Data Dictionary & Provenance** | JSON schema specifications (`site/data/*`) and provenance records for all vector figures and boards | [`docs/data-dictionary.md`](docs/data-dictionary.md) · [`docs/asset-provenance.md`](docs/asset-provenance.md) |
| **Verification & Build Pipeline** | Deterministic scripts for matrix extraction, data binding, asset inlining, and repository hygiene auditing; editable site sources (head / CSS / markup / behaviour) with a one-command rebuild | [`scripts/`](scripts) · [`site/src/`](site/src) |

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
    <img src="assets/readme/divider.svg" width="100%" alt="section divider">
  </picture>
</p>

<a id="01--three-ways-to-spend-the-next-opportunity"></a>
## 01 — Taxonomy of Intervention Commitments

To establish **recursive dependence**, a run must modify an improvement mechanism (proposer $g_t$, evaluator $e_t$, memory $m_t$, or controller $\pi_t$) and subsequently invoke that modified mechanism in a later improvement operation. At checkpoint $t$ with state $s_t = (x_t, g_t, e_t, m_t, \pi_t, b_t)$ and visible history $h_t$, the controller commits the next unit of budget $b_t$ to an admissible action $a_t \in \mathcal{A}(h_t, b_t)$. We classify every commitment by the immediate opportunity it purchases at the declared system level:

<p align="center">
  <a href="assets/readme/board-decisions.svg" title="Open full size" target="_blank" rel="noopener">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/board-decisions-dark.svg">
    <img src="assets/readme/board-decisions.svg" width="100%" alt="Three ways to spend the next opportunity: Continue, Investigate, Redirect">
  </picture>
  </a>
</p>

| Commitment | Operational Definition | Primary Identification Question | Representative Mechanisms |
| --- | --- | --- | --- |
| ![Continue](https://img.shields.io/badge/Continue-2F7A63?style=flat-square) | Allocates the next opportunity to the declared incumbent direction (expanding an active lineage, taking another native training step, or admitting a candidate to the persistent registry). | **Does ranking a recipient settle the expenditure?** Comparing parent samplers presupposes expansion is already authorized; probation gates alter both current membership and downstream tool dependencies. | **DGM** (archive sampling) · **HGM** (progressive widening) · **MedRSI** (cohort probation gate) · **SpecRSI** (speculative generation) |
| ![Investigate](https://img.shields.io/badge/Investigate-8B5F1D?style=flat-square) | Commits resources to acquiring or inspecting diagnostic evidence $Z$ at cost $c_d$ before committing to a productive edit or terminal selection. | **What work does diagnosis displace, and who can still respond?** Charging measurement against a fixed round budget displaces training or repair; conditioning on a paid snapshot omits missed task starts. | **CoEvo-RSI** (charged vs. uncharged evaluation) · **EmbRSI** (pre-purchase vs. paid-fork disclosure) · **EvoAlloc** (selective fidelity) |
| ![Redirect](https://img.shields.io/badge/Redirect-AC594C?style=flat-square) | Transfers the active budget to an alternative branch, variation operator, target distribution, or restored archive/memory state. | **What state transfers, and when is recovery billed?** Gains from imported memory can reflect initial contents, continued target writes, or selective retrieval; post-load clocks censor failed restorations. | **Full SIM** (structured memory import + updates) · **MemEvolve** (architecture evolution with store reset) · **ProcStream-RSI** (scoped vs. global skill slots) |

<p align="center">
  <a href="assets/figures/fig01-timeline-continue.png" title="Open full-size PNG" target="_blank" rel="noopener">
    <img src="assets/figures/fig01-timeline-continue.webp" width="100%" alt="Figure 1: Continue route — milestones from self-edits to gated expansion, 2022–2026">
  </a>
</p>

<p align="center">
  <a href="assets/figures/fig02-timeline-investigate.png" title="Open full-size PNG" target="_blank" rel="noopener">
    <img src="assets/figures/fig02-timeline-investigate.webp" width="100%" alt="Figure 2: Investigate route — milestones from self-feedback to priced evidence, 2023–2026">
  </a>
</p>

<p align="center">
  <a href="assets/figures/fig03-timeline-redirect.png" title="Open full-size PNG" target="_blank" rel="noopener">
    <img src="assets/figures/fig03-timeline-redirect.webp" width="100%" alt="Figure 3: Redirect route — milestones from co-evolution to memory and environment redesign, 2019–2026">
  </a>
</p>

<p align="center">
  <a href="assets/figures/fig04-decision-commitments.png" title="Open full-size PNG" target="_blank" rel="noopener">
    <img src="assets/figures/fig04-decision-commitments.webp" width="100%" alt="Figure 4: Three commitments at an improvement checkpoint">
  </a>
</p>

### Hierarchy of Evaluation Estimands (`E1`–`E5`)

A recurring flaw in the RSI literature is citing evidence at one level of aggregation to support a claim at another. We separate five distinct objects of inference:

- **`E1` — Artifact Performance:** Task-level utility of a fixed solver or candidate $x$ on an external evaluation distribution.
- **`E2` — Improver Offspring Quality:** Quality of fresh successors generated by a revised improver $g'$ versus baseline $g$ from matched parent states under a common evaluator.
- **`E3` — Local Action Return at a Checkpoint:** Expected terminal return $Q_H^\rho(h, b, a) - Q_H^\rho(h, b, a')$ of forcing admissible action $a$ over $a'$ at an eligible checkpoint $(h, b)$ and following continuation policy $\rho$ to a common deadline $H$.
- **`E4` — First-Use / Activation Timing:** Return to activating an eligible frozen revision immediately versus deferring activation for one incumbent round under a common initial budget, deadline, and prespecified fallback for branches that exhaust budget before installation.
- **`E5` — Controller Policy Transfer:** Return to deploying an intervention or allocation rule $\pi'$ against an alternative across a held-out population of internal checkpoints.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
    <img src="assets/readme/divider.svg" width="100%" alt="section divider">
  </picture>
</p>

<a id="02--where-the-alternatives-first-diverge"></a>
## 02 — Where the Alternatives First Diverge: Three Worked Analyses

Even when two experimental arms share a starting state and nominal budget, **the point of enrollment determines what the contrast actually identifies**. Intervening after an outer gate, after a diagnostic payment, or after a memory load conditions on an intermediate event and silently alters the estimand:

| Case Study & Decision | Point of First Divergence | Empirical Evidence & Quantitative Findings | Identification Limit in Published Designs |
| --- | --- | --- | --- |
| **Huxley Gödel Machine (HGM)**<br>*Dispatch vs. Target Selection* (§5.1) | **Before the expansion gate.** The progressive-widening gate commits the slot (`expand` iff $N_t^\alpha \ge \|T_t\|$, else `evaluate`) *before* clade or node Thompson samplers choose a target. | In **DGM**, archive sampling outperforms greedy best-parent expansion (**50.0% vs. 39.7%** on SWE-bench; **38.0% vs. 30.0%** on Polyglot subset). In **Darzi et al.**, a fitted edit scorer leads parent-rate selection under a fixed checker budget. | Comparing parent samplers within funded expansions leaves the dispatch decision open: a better parent draw can reshape future archive statistics without testing whether the current slot should instead fund another evaluation. |
| **Embodied RSI (EmbRSI)**<br>*Purchase vs. Disclosure of Diagnosis* (§5.2) | **Before diagnostic payment** (1,080 assigned positions) vs. **at a paid snapshot** (892 reachable later positions). | Across 60 streams $\times$ 3 checkpoints at budget $b$, paid route $C$ spends **5,640 diagnostic steps** and saves 142 elsewhere (**net +5,498 steps**). Deployment return $C - A$ is **$-1.85$ pp** $[-2.87, -1.02]$ at $0.75b$, **$-0.09$ pp** $[-0.28, 0.00]$ at $b$, and **$0.00$** at $1.25b$. Paid-fork disclosure ($B2$, informed vs. masked proposer) is **$-0.11$ pp** $[-0.34, 0.00]$ over 892 positions. | Enrolling at a paid snapshot conditions on resources already spent and drops **4/20 low-budget mismatches** where paying for diagnosis prevented scheduled repair work from ever starting. Subtracting a paid-fork effect from a deployment effect mixes populations. |
| **Self-Improvement Memory (Full SIM)**<br>*Initialization vs. Costed Restoration* (§5.3) | **Before store loading and migration.** Starting the clock after loading omits failed transfers and restoration overhead; disabling target writes confounds initial contents with ongoing adaptation. | Across 10 independently evolved coding harnesses $\times$ 10 target rounds, **Full SIM** (importing structured source records + continuing target-run updates) gains **+2.36 held-out TB4 points** over **No SIM** (95% CI $[1.05, 3.68]$; 9/10 pairs favor Full SIM). | Because **No SIM** omits the structured store throughout target search rather than starting an empty store under the same target write rules, the isolated contribution of imported source records—and net recovery including failed loads—remains unidentified. |

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
    <img src="assets/readme/divider.svg" width="100%" alt="section divider">
  </picture>
</p>

<a id="03--the-authority-matrix"></a>
## 03 — Operation-Level Authority Matrix ($19 \times 7$)

A system's nominal architecture does not reveal who actually exercises discretion at runtime. Across **19 intensively audited reports** and **7 operational decision columns** (`round` · `branch` · `operation` · `buy` · `content` · `adopt` · `rule`), we code **122 witnessed authority cells** (out of 133 matrix positions), linking every symbol to its exact algorithm line or passage in Appendix B.

<p align="center">
  <a href="docs/screenshots/authority-matrix-2x.png" title="Open the full 19 × 7 matrix table (2× PNG)" target="_blank" rel="noopener">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/readme/board-matrix-dark.svg">
      <img src="assets/readme/board-matrix.svg" width="100%" alt="Authority matrix preview: six reports by seven authority columns with coded cells — click to open the full 19 × 7 table">
    </picture>
  </a>
</p>

*Above: Six-report preview of the authority atlas. Click the board for the [full $19 \times 7$ high-resolution table (2× PNG)](docs/screenshots/authority-matrix-2x.png), or launch the [interactive matrix explorer ↗](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/#matrix) to filter by authority code and inspect all 122 primary-source witness passages.*

| Code | Authority / Mechanism Type | Count | Code | Authority / Mechanism Type | Count |
| :---: | --- | ---: | :---: | --- | ---: |
| **`S`** | **Supplied rule** selecting among alternatives (e.g., Thompson sampler, bandit, anchor gate) | 42 | **`E`** | **Search-authored rule** revised during the run (e.g., evolved stopping or parent-selection code) | 8 |
| **`A`** | **Agent or learned policy** exercising runtime discretion | 25 | **`V`** | **Later invocation** of an edited improvement rule in a subsequent cycle | 4 |
| **`C`** | **Constraint or mandatory step** (e.g., fixed width, compulsory child benchmark, budget ceiling) | 25 | **`X`** | **Task-level operation** (discretion exercised inside the optimized project rather than the improver) | 3 |
| **`T`** | **Prescribed schedule** (e.g., epoch boundary, fixed iteration cadence, periodic review timer) | 14 | **`H`** | **Human experimenter** intervention (e.g., manual plateau stopping) | 1 |

- **Schedules coexist with discretion:** 13 of 19 reports combine a prescribed schedule or cap (`T`/`C`) with a supplied or learned choice rule (`S`/`A`). In 6 of 13 paired witnesses, the schedule opens the exact decision that the choice rule resolves (e.g., Red Queen GM epoch evaluator challenges); in the other 7, they govern distinct stages (e.g., EvoAlloc reflection cadence vs. validation-window promotion).
- **First-use timing (`E4`) in the 19 reports:** Both immediate and delayed activation orders of a focal frozen revision are supported by the documented procedure in **8 reports**, excluded by mandatory immediate promotion or single-predecessor recurrence in **8 reports**, and unresolved in **3 reports** (`SICA`, `Gödel Agent`, `MetaSkill-Evolve`). **None of the 19 reports** experimentally assigns both orders at a common checkpoint and scores them at a common deadline.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
    <img src="assets/readme/divider.svg" width="100%" alt="section divider">
  </picture>
</p>

<a id="04--what-the-evidence-establishes"></a>
## 04 — Cross-Cutting Synthesis: What Existing Evidence Establishes

1. **Selecting a recipient does not settle the next expenditure (§4.1).** Whole-search comparisons in **DGM** and **GEPA** show that stochastic archive sampling beats greedy expansion when expansion is mandatory. However, in **HGM**, progressive widening gates whether expansion occurs at all; in **HGM-Dual**, a pre-search stability check alters how many proposals each expansion generates (1 general vs. 1 general + 2 targeted). In **MedRSI**, increasing probation from 1 to 3 qualifying cohorts lifts round-30 balanced accuracy from **84.7% to 94.4%** while cutting registered tools from **39 to 18** (eliminating a tool with a +6.1 pt discovery gain that degraded later cohorts); requiring 5 cohorts yields **94.3%** (12 tools) at the cost of two additional qualifying rounds.
2. **Diagnosis displaces productive work and alters downstream responsiveness (§4.2).** In **CoEvo-RSI**, doubling per-state measurement from 16 to 32 evaluations increases measurement share from **9.7% to 19.3%**, displaces one training iteration per round (13 $\to$ 12), and reverses the direction of the endpoint change depending on whether measurement is billed inside the round budget (**44.9 $\to$ 44.1**) or funded externally (**46.0 $\to$ 46.3**), despite an unchanged 0.88 top-rank overlap. A pure observation has **zero expected decision value** if a single feasible continuation policy that ignores the outcome already attains the conditional optimum almost surely across diagnostic realizations.
3. **Inheritance depends on the transferred object, its update rule, and its recovery cost (§4.3).** **MemEvolve** evolves a memory-processing architecture while resetting the inner store each outer iteration; **Full SIM** transfers populated records and keeps writing to them; **MedRSI** registers callable tools into a shared dependency graph. In sequential transfer (**Hu et al.**; **MCMA**), raw trajectories can induce negative forward transfer where distilled or coarser abstractions succeed, and shuffling task order can reverse apparent gains.
4. **Action agreement on shared inputs is not deployment return (§4.4).** Observing two rules on fixed, shared inputs measures behavioral discrepancy (`P`), whereas deploying a rule alters the trajectory of future states and admissions. On **ProcStream-RSI** (**Cheng et al.**), reassigning archived outputs to family-scoped vs. global slots without new search (**SC1**, 8 streams) raises mean trajectory utility by **$+0.103$** $[0.052, 0.151]$. After one shared decision (**SC2**, 18 streams), the difference is **$+0.041$** $[-0.004, 0.107]$ (compatible with zero). Over 12 live rounds with active editing and gating (**SC3**, 27 streams), scoped admission yields **63 admissions vs. 12** under global replacement and a **$+0.063$** $[0.037, 0.094]$ trajectory gain. Because SC1, SC2, and SC3 sample different populations and histories, their effects cannot be subtracted to isolate feedback.
5. **Trigger drift and schedule transfer across hosts (Appendix J).** In **CoEvo-RSI**, attribution judge accuracy rises from **58.1% (rounds 1–10) to 73.7% (rounds 31–40)** as the failure pool shifts, trailing a constant "always-harness" predictor early (64.3%) before overtaking it late (44.5%). Comparing an evolving judge (**58% $\to$ 74%**) against a frozen round-0 judge (**58% $\to$ 66%**) mixes judge improvement with diverging failure trajectories. When transferring allocation schedules on Terminal-Bench 2, replaying the 35B host's adaptive schedule on the 35B host nearly matches live feedback (**43.8 vs. 44.6**, difference $+0.8$, 95% CI $[-2.1, 3.6]$), but replaying that same 35B schedule on the 9B host scores **19.1 vs. 23.4** for live 9B feedback (matching the preset cosine ramp at **19.2**).
6. **Single-Family Sensitivity (§4.5).** Across five narrow synthesis questions, direct empirical support rests on just **6 contrasts from 3 research families**: removing **CoEvo-RSI** eliminates the training-displacement (`C1`), frozen-judge (`H05`), and cross-host schedule replay (`H06`) comparisons; removing **EmbRSI** eliminates the pre-purchase vs. paid-fork disclosure contrast (`B1`/`B2`) and low-budget missed starts; removing **Full SIM** eliminates the paired continuation-program gain (`I1`); and removing **Cheng et al.** eliminates the contrast between fixed-output reassignment and live trajectory divergence (`SC1`–`SC3`).

<a id="05--designing-the-missing-comparison"></a>
## 05 — Counterfactual Experimental Designs (`D1`–`D4`)

To identify the causal return of an intervention decision rather than an artifact of history or accounting, an experiment must **intervene at the exact point where admissible alternatives first diverge**, hold external rules fixed, and score all branches at a common wall-clock or budget deadline $H$:

| ID | Target Decision | Enrollment & Fork Protocol | Resource Accounting & Required Controls | Target Estimand |
| :---: | --- | --- | --- | --- |
| **`D1`** | **Dispatch at an Authorized Gate**<br>*(Expansion vs. Evaluation)* | Enroll the **first tie** in each independent search where both an expandable parent and a node with remaining evaluation tasks exist and are affordable. Clone archive, controller state, caches, and remaining budget $b$. | Override the native gate for **one commitment** (force one expansion in arm A vs. one evaluation in arm B) while preserving each operation's target sampler. Resume the identical controller $\rho$ and score both arms at deadline $H$. | State-specific (`E3`) or first-tie population return $\Delta_{\text{expand},\text{eval}}(D)$ to overriding dispatch once. |
| **`D2`** | **Diagnostic Purchase vs. Disclosure**<br>*(Value of Information)* | **Purchase arm:** Enroll *before* payment; compare direct action ($A$) against paid diagnosis with masked ($B$) and informed ($C$) proposers across budgets spanning the cost of one repair. **Disclosure arm:** Fork from a common paid snapshot. | Charge diagnostic cost $c_d$ and elapsed time against deadline $H$; retain unstarted tasks in the deployment denominator. In the paid fork, match all automatic cache, memory, and training writes, and log whether the terminal selector reads $Z$. | Net purchase return $\Delta_{\text{probe}}(d \mid h, b)$ (`C - A`) vs. conditional disclosure return (`C - B`) along the paid route. |
| **`D3`** | **State Initialization vs. Costed Restoration**<br>*(Memory & Archive Transfer)* | Pair a source-populated store ($K$), an empty store ($R$), and staying on the incumbent ($O$) on identical exogenous task sequences. For **initialization**, match post-load processing time; for **net recovery**, start the clock *before* loading. | Apply **identical target retrieval and writing rules** to both $K$ and $R$ (so $R$ can acquire records during search). For net recovery, bill migration, validation, and rebuild costs to $K$, and retain failed loads/timeouts under a prespecified fallback. | Bundled switch ($Y_K - Y_O$), isolated initialization contribution ($Y_K - Y_R$), and reset switch ($Y_R - Y_O$) at deadline $H$. |
| **`D4`** | **Checkpoint Action & Activation Timing**<br>*(Immediate vs. Delayed Use)* | At a reproducible saved checkpoint $(s, h, b)$ after a revision clears eligibility, fork into immediate activation vs. running the incumbent for one step before installing the **same frozen revision**. | Reserve budget or retain branches where delayed installation no longer fits in the delayed-arm denominator under a declared incumbent fallback. Use fresh post-checkpoint seeds for $\delta(s,h,b)$ and independent runs for $\Delta(D)$. | Local action contrast (`E3`, Panel A) or first-use timing contrast (`E4`, Panel B) without survival conditioning. |

<p align="center">
  <a href="assets/figures/fig21-checkpoint-design.png" title="Open full-size PNG" target="_blank" rel="noopener">
    <img src="assets/figures/fig21-checkpoint-design.webp" width="100%" alt="Figure 21: Checkpoint contrast design — Panel A compares affordable actions at one save; Panel B compares immediate vs. delayed activation of a frozen revision">
  </a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
    <img src="assets/readme/divider.svg" width="100%" alt="section divider">
  </picture>
</p>

<a id="06--what-remains-unresolved"></a>
## 06 — Open Problems & Research Priorities

- **Costed recovery with failed loads under a common pre-load deadline (`0` direct families):** Across all 33 registered contrasts and targeted follow-up searches, no study jointly holds target writing rules fixed, starts the clock prior to store loading, and retains failed or timed-out restorations at a common deadline.
- **Isolating initial memory contents from continual target writes:** In **Full SIM**, imported source records and ongoing target-run updates operate together; whether source-record initialization alone improves held-out performance under active target writing remains unidentified.
- **Override authority at dispatch ties:** Testing whether an additional measurement beats candidate generation near a tie requires overriding the native progressive-widening or epoch schedule at eligible checkpoints while tracking evaluation noise and remaining horizon.
- **Editorial scope and independent replication:** Source coding and the eight adjacent-method worksheet applications (`Tree of Thoughts`, `Self-Refine`, `Self-RAG`, `Toolformer`, `MemGPT`, `RAG`, `DAgger`, `Constitutional AI`) are editorial. Independent human expert readings and empirical evaluation of the decision guide's effect on researcher judgment remain outstanding.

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
    <img src="assets/readme/divider.svg" width="100%" alt="section divider">
  </picture>
</p>

<a id="07--catalog"></a>
## 07 — Catalog of the 19 Intensively Audited Reports

<details>
<summary><b>Expand the 19 intensive reports (focal objects · authority codes by column · primary sources)</b></summary>

| # | Report | Focal Recursive Object | Coded Authority Columns | Primary Source |
| ---: | --- | --- | --- | --- |
| 01 | **Red Queen GM** | Archived workspace with revised meta-agent & promoted evaluator | `round` T/C · `branch` S · `buy` S · `content` S · `adopt` S | [arXiv ↗](https://arxiv.org/abs/2606.26294v3) |
| 02 | **SEAL** | Outer model updated from reinforced self-edits | `round` T/A · `branch` C · `buy` C · `adopt` S | [arXiv ↗](https://arxiv.org/abs/2506.10943v2) |
| 03 | **Self-Rewarding LM** | Successive generator-judge model in M1–M3 sequence | `round` T/S · `branch` C · `buy` C · `adopt` S | [arXiv ↗](https://arxiv.org/abs/2401.10020v1) |
| 04 | **Promptbreeder** | Retained mutation-prompt and task-prompt unit | `round` T/H · `branch` S · `operation` S · `buy` C · `adopt` C | [arXiv ↗](https://arxiv.org/abs/2309.16797) |
| 05 | **Darwin GM** | Admitted code-editing agent in growing archive | `round` T/C · `branch` C/S · `buy` C/S/A · `content` A · `adopt` S | [arXiv ↗](https://arxiv.org/abs/2505.22954v3) |
| 06 | **Huxley GM** | Self-modifying agent in progressive-widening tree | `round` C · `branch` S · `buy` S · `content` S · `adopt` S | [arXiv ↗](https://arxiv.org/abs/2510.21614v1) |
| 07 | **Hyperagents** | Archived hyperagent & editable parent selector (App. E.5) | `round` T/C · `branch` S/E · `buy` C/A · `content` A · `adopt` S · `rule` V | [arXiv ↗](https://arxiv.org/abs/2603.19461v2) |
| 08 | **Mendel GM** | Archived clonal self-editor with operator selection | `round` C · `branch` S · `operation` S · `buy` S · `content` S · `adopt` S | [arXiv ↗](https://arxiv.org/abs/2608.07645) |
| 09 | **STOP** | Returned outer improver program (seed vs. evolved shortlist/exit) | `round` T/E · `branch` E · `operation` E · `buy` E · `adopt` S/E · `rule` V | [arXiv ↗](https://arxiv.org/abs/2310.02304) |
| 10 | **SICA** | Highest-utility archived modifier & concurrent overseer | `round` T/A · `branch` S · `operation` A · `buy` A · `content` A · `adopt` C | [arXiv ↗](https://arxiv.org/abs/2504.15228v2) |
| 11 | **Gödel Agent** | Live self-inspecting and self-patching agent logic | `round` A · `operation` A · `buy` A · `content` A · `adopt` A | [arXiv ↗](https://arxiv.org/abs/2410.04444v4) |
| 12 | **Skill∞** | Reviewed outer meta-skill & rewritten tie-selection rule | `round` C/A · `branch` A · `buy` C/A · `content` A · `adopt` S/E · `rule` V | [arXiv ↗](https://arxiv.org/abs/2610.35434v1) |
| 13 | **EvoAlloc** | Validated challenger evaluation-allocation strategy | `round` T · `branch` S · `buy` S/A/E · `adopt` S · `rule` V | [arXiv ↗](https://arxiv.org/abs/2610.12086v1) |
| 14 | **Self-referential matrix** | Self-updated weight matrix under per-input recurrence | `round` T · `branch` C · `buy` C · `adopt` C | [PMLR ↗](https://proceedings.mlr.press/v162/irie22b.html) |
| 15 | **Self-referential learner** | Stored self-modifying network state in LRU population buffer | `round` T · `branch` S · `buy` C · `adopt` S | [OpenReview ↗](https://openreview.net/pdf?id=WAcLlCixQP7) |
| 16 | **EPOCH** | DPO-trained heuristic proposal model & expert pool | `round` T/S · `branch` S · `operation` S · `buy` C · `adopt` S | [arXiv ↗](https://arxiv.org/abs/2610.17379v1) |
| 17 | **RecurIR** | Policy passing transfer/retention gates & counterexample generator | `round` C · `buy` C · `content` A · `adopt` S | [arXiv ↗](https://arxiv.org/abs/2611.18006v1) |
| 18 | **MetaSkill-Evolve** | Eligible frontier branch with slow-loop meta-skill revision | `round` T/C/S · `branch` S/A · `buy` A · `content` S/A · `adopt` S | [arXiv ↗](https://arxiv.org/abs/2607.05297v1) |
| 19 | **BoxBox** | Confirmed executable harness revision under kernel validation | `round` T/S/A · `branch` X · `buy` X · `content` X · `adopt` S/A | [arXiv ↗](https://arxiv.org/abs/2611.09218v3) |

</details>

<a id="08--citation"></a>
## 08 — Citation

```bibtex
@misc{huo2026intervention,
  title  = {Intervention Decisions in Recursive Self-Improvement:
            A Critical Survey of Evidence and Evaluation},
  author = {Huo, Guohao and Kong, Junxin and Zhong, Yimeng and Yue, Yutao and Chen, Jintai and Tang, Hao},
  year   = {2026},
  note   = {Manuscript under review}
}
```

Guohao Huo and Junxin Kong contributed equally; Guohao Huo is the project lead; Hao Tang is the corresponding author. Machine-readable citation metadata is available in [`CITATION.cff`](CITATION.cff).

<a id="09--contributing"></a><a id="contributing"></a>
## 09 — Contributing & Audit Protocol

- **Cell or Passage Corrections:** Open an issue citing the section, table, figure, or matrix cell identifier (e.g., `#cell-rsi010-buy-S`) alongside the exact primary-source locator.
- **Additional Primary Comparisons:** Propose one primary study per issue or pull request with a canonical link (`arXiv`, `DOI`, `OpenReview`, or proceedings URL) and specify which decision estimand (`E1`–`E5` or `D1`–`D4`) it informs.
- **Rebuilding the Matrix & Companion Site:** Run `scripts/extract_matrix.py`, then rebuild the single-file site with `python3 site/src/build_site.py` (it runs `scripts/bind_site_data.py` and `scripts/inline_site_assets.py`), and verify with `python3 scripts/repo_audit.py .`.

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for full guidelines. Please submit corrections and nominations via GitHub Issues.

<a id="10--license"></a><a id="license"></a>
## 10 — License

Code and build scripts are released under the **MIT License** ([`LICENSE`](LICENSE)); survey text, structured datasets, and vector figures are available under **CC BY 4.0** unless venue copyright terms require otherwise upon publication.

> **Evidence status.** Source checks were editorial; independent readings and reader evaluation remain outstanding.
