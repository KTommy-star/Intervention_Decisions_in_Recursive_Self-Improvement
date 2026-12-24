# Paper brief — Intervention Decisions in Recursive Self-Improvement: A Critical Survey of Evidence and Evaluation

> Auto-extracted from `main.tex` by `paper_brief.py`. Treat as a draft; verify every line against the manuscript before publishing.

## Story atoms

- **Title**: Intervention Decisions in Recursive Self-Improvement: A Critical Survey of Evidence and Evaluation
- **Author line**: `Guohao Huo (School of Computer Science, Peking University, Beijing; The Hong Kong University of Science and Technology (Guangzhou), Guangzhou), Junxin Kong (University of Electronic Science and Technology of China, Chengdu), Yimeng Zhong, Yutao Yue, Jintai Chen (The Hong Kong University of Science and Technology (Guangzhou), Guangzhou), Hao Tang (School of Computer Science, Peking University, Beijing) · Guohao Huo and Junxin Kong contributed equally. Guohao Huo led the project. Current address: The Hong Kong University of Science and Technology (Guangzhou), 1 Duxue Road, Nansha District, Guangzhou 511458, China. Corresponding author. School of Computer Science, Peking University, Beijing, China. Email bjdxtanghao@gmail.com.` · anonymous = **False**
- **Keywords**: recursive self-improvement, metareasoning, adaptive operator selection, value of information, intervention timing

## Abstract (verbatim, cleaned)

> When should a self-improving system try another candidate, pay for evidence, or change direction? A critical review examines 19 reports in depth and synthesizes 33 outcome contrasts across 25 research families. Choosing a parent for expansion leaves open whether to fund that expansion. A diagnostic can displace training or leave too little time for repairs. Memory transfer can combine inherited records with later writes. Three evaluation designs separate these effects by intervening when alternatives first diverge. The net benefit of restoration remains unresolved when failed loads count against a common deadline. Code & Website.

## Contributions (from the Contributions subsection)

1. Authorization and adoption. We map who can authorize an operation, choose its target and admit its output for later use. SpecRSI can generate successors while checks are pending. MedRSI can test a tool before admitting it to a shared registry. These cases distinguish the timing of exploration from the timing of lasting adoption.
2. Purchase and response. We distinguish buying evidence, sharing it throughout a paid route and revealing it at a specific point after payment. We show how to identify the work a purchase displaces and trace who can still use the result, including the component that selects the final output.
3. Inheritance and use. We identify which gains can be attributed to a complete memory program and what further comparison would isolate its initial contents. Equal processing time after loading tests the contribution of those contents under common update rules. A decision about whether to restore them also requires counting loading time and failed transfers.

## Outline

- Introduction
  - Contributions
  - Related Work
- Scope and Evidence Base
  - The test for recursive dependence
  - Which records answer which questions?
  - Targeted update and stopping rule
  - Source checks and independence
- Identifying the Decision
  - Locate the commitment
  - Trace the output to its consumers
  - Separate behavior on shared inputs from deployment return
- What Existing Evidence Establishes
  - Selecting a recipient does not settle the next expenditure
  - What diagnosis displaces and who can still respond
  - Inheritance depends on the object, its use and its recovery cost
  - A common boundary across the three decisions
  - Which conclusions depend on a single family?
- Designing the Missing Comparison
  - HGM and the next expenditure
  - EmbRSI and the purchase of diagnosis
  - Full SIM and the cost of restoration
  - What the examples demonstrate
- Limits and Research Priorities
  - What the evidence leaves open
  - Three comparisons that could change a decision
  - Conclusion
  - LLM Usage Statement
- Discovery and Claim-Level Sensitivity
  - Removing individual source families
  - Deployment in archive-based search
- Primary Witnesses for the Authority Matrix
  - Retrieval batches and revision update
- Published Comparison Designs
  - What existing benchmarks let an experimenter test
- Additional Decision Designs and Estimands
  - A decision contrast beyond an improver audit
  - Design and analysis
- Selection History and Coding Detail
  - Retrieval, screening and duplicate reports
  - A schedule can coexist with discretion
- Formal Decision Conditions and Additional Examples
  - State, authority and the objective
- Editorial Applications
  - Applying the worksheet to adjacent methods
- Related Methods for Choosing a Comparison
  - Should a short run earn a longer trial?
  - Would another observation change the returned answer?
  - Which candidate should remain available for later use?
  - Did the evaluator improve, or did its inputs change?
  - What can be learned when only one action ran?
- Extended Review of Related Work
  - What changes across rounds?
  - Who chooses the next computation?
  - When does more training change the next training problem?
  - Does the update rule travel to a new task?
  - Which parts of a search can an agent rewrite?
  - When should a proposed change take effect?
  - Which decisions can feedback still change?
  - What does the next agent inherit?
  - Who sets the next task?
  - Which part of a robot's practice loop improves?
  - What does a benchmark score establish?
- Evaluation and Schedule Transfer
  - When the trigger signal changes meaning
  - When a schedule travels

## Figures

| # | id | Caption | Alt |
| ---: | --- | --- | --- |
| 1 | `timeline-continue` | Continue route: selected milestones from self-edits to gated expansion. Earlier work edits weights, prompts, scaffolds, training data or logic; later work evolves archives and gates expansion. Each card gives the year of the version cited in this survey. | A ribbon timeline of eight Continue milestones from 2022 to 2026 with staggered cards and one flat illustration per milestone. |
| 2 | `timeline-investigate` | Investigate route: selected milestones from self-feedback to priced evidence. Early work obtains observations through self-feedback, retrieval and tool calls; later work prices what diagnosis displaces and who can still respond. Each card gives the year of the version cited in this survey. | A ribbon timeline of eight Investigate milestones from 2023 to 2026 with staggered cards and one flat illustration per milestone. |
| 3 | `timeline-redirect` | Redirect route: selected milestones from co-evolution to memory and environment redesign. Self-generated tasks and reusable skills give way to a self-evolving allocator, memory return, evolved training scenes and embodied coding agents. Each card gives the year of the version cited in this survey. | A ribbon timeline of eight Redirect milestones from 2019 to 2026 with staggered cards and one flat illustration per milestone. |
| 4 | `decision-commitments` | Three commitments at an improvement checkpoint. Classify the expenditure by the opportunity it buys at the declared level. | A shared checkpoint branches into continuation, investigation, and redirection. |
| 5 | `fig02-recursive-dependency` | Two routes from an edit to a later improvement decision. Promptbreeder passes on a mutation prompt. In Skill∞, a revised condition for keeping a tied candidate is subsequently invoked. | The first panel traces prompt inheritance. The second traces an eligibility rule from its revision to a later choice. |
| 6 | `dgm-endpoints` | Darwin G\"odel Machine whole-search endpoints under two parent policies. Archive sampling exceeds greedy and latest-only search on SWE-bench and on the 50-item Polyglot search subset. | Two panels compare sampled archive, greedy archive and latest-only search endpoints. |
| 7 | `specrsi-supervision` | SpecRSI training supervision and complete-search outcome. Adding paired return differences raises held-out complete-search gain from 5.40 to 6.30 percentage points while training tokens rise from 237k to 284k. | Two panels compare means alone with means plus paired differences on held-out gain and training tokens. |
| 8 | `medrsi-threshold` | MedRSI tool admission threshold across one, three and five qualifying cohorts. Raising the requirement from one to three cohorts lifts round-30 balanced accuracy from 84.7 to 94.4\\% and cuts registrations from 39 to 18. | A line chart shows round-30 balanced accuracy by qualifying cohorts, with a gate illustration and registration counts below. |
| 9 | `scoped-vs-global` | Scoped versus global skill use in three distinct comparisons. SC1 and SC3 favour scoped use and the SC2 interval includes zero. The populations differ, so the effects cannot be subtracted. | Three intervals show scoped minus global utility for SC1, SC2 and SC3. |
| 10 | `felix-intervals` | FELIX-C3 evidence-based adoption against freezing and coin-flip adoption. Both round-32 solve-rate differences are positive, but their descriptive 95\\% intervals include zero. | Two intervals show round-32 solve-rate differences against freezing and against coin-flip adoption. |
| 11 | `hgm-dispatch` | HGM separates dispatch from target selection. The proposed first-tie experiment varies one expenditure while preserving the target rules and subsequent controller. | The upper panel traces dispatch to the parent or evaluation sampler. The lower panel compares one expansion with one evaluation at the same deadline. |
| 12 | `embrsi-passes-steps` | EmbRSI Precondition-and-Goal Repair deployment at budget $b$. Route C spends 5,498 more pooled steps than direct repair while losing one pass in 1,080 positions. | A table and bar chart compare passes and total pooled steps for routes A, B and C. |
| 13 | `embrsi-deployment-start` | EmbRSI deployment-start comparison. Routes A, B and C share one enrollment boundary before purchase, so $C-A$ measures net purchase return across all 1,080 assigned positions at three budgets. | Three routes from a common deployment start: direct repair, paid diagnosis with the proposer masked, and paid diagnosis with the proposer informed. |
| 14 | `embrsi-paid-snapshot` | EmbRSI paid-snapshot comparison. After payment the route is fixed and only proposer access varies, leaving 892 later positions in which displaced work can still occur. | Two access conditions at a paid snapshot: the proposer is masked or revealed, with the same fixed route afterwards. |
| 15 | `sim-paired` | Published Full SIM versus No SIM comparison of whole procedures. Nine of ten independently evolved harness pairs favour Full SIM, with a mean paired gain of 2.36 held-out TB4 points. | Two trays labelled Full SIM and No SIM feed a held-out scoring clipboard, above a paired difference interval. |
| 16 | `sim-restoration` | Proposed Full SIM comparisons. Matched post-load time tests initialization. Starting before loading captures recovery costs and failures. | One arm restores structured records and one starts empty. Both use the same destination and target-store rules. |
| 17 | `first-use-timing` | First-use timing for one frozen version. The clock starts when the version clears eligibility and stops at the first improvement operation it governs; the two orders differ only in when the version is first activated. | Two timelines compare activating the frozen version immediately with activating it after one incumbent round. |
| 18 | `evidence-collections` | Original screening and coding counts. Citation roles refer to the core register before the contextual expansion. These overlapping counts cannot be added. | Separate cards distinguish discovery records, provisional family labels, coded reports and outcome contrasts. |
| 19 | `estimand-levels` | The three levels of averaging in a checkpoint comparison. The first fork from one saved state gives a paired difference; averaging over the distinct states behind one observed history gives the second level; averaging over the checkpoints the trigger enrolls gives the third. | Three panels show one fork, several states sharing one history, and the enrolled checkpoints, each ending in an average. |
| 20 | `checkpoint-clone-state` | What a checkpoint comparison must clone. The executor, improver, evaluator, archive, caches, controller version, visible history and remaining budget all enter both arms identically; only the policy under test differs. | A saved checkpoint with eight components forks into two arms that receive the same cloned state and produce separate outcomes. |
| 21 | `checkpoint-design` | At one save, compare affordable actions (A) or activation now versus after one round (B). Retain lost activation opportunities. Estimate effects across saves using independent eligible histories. | Panel A compares continuation, a paid probe with a prespecified response, and switching. Panel B compares immediate use of the same frozen candidate with use after one incumbent round, with a declared fallback. |
| 22 | `coevo-attribution` | CoEvo-RSI attribution accuracy against constant predictors across rounds. The judge trails the always-harness constant early and exceeds both constants late, so the compared population changes with the rounds. | Three panels compare judge, always-harness and always-model accuracy in early, middle and late rounds. |
| 23 | `coevo-schedule-transfer` | CoEvo-RSI schedule transfer across hosts at round 40 on Terminal-Bench 2. Live feedback leads on both hosts, but the 35B live-minus-replay interval includes zero and the hosts differ in capacity and judge reliability. | Two rows compare constant, preset cosine, strong-host replay and live feedback scores on 35B and 9B hosts. |

## Numeric / short-string macros (fact ledger)

| Macro | Value |
| --- | ---: |
| `\CoreReports` | 17 |
| `\EventRows` | 21 |
| `\RuleReports` | 14 |
| `\RewriteReports` | 2 |
| `\ImproverReports` | 4 |
| `\ProbeReports` | 5 |
| `\FirstUsePossible` | eight |
| `\FirstUseExcluded` | eight |
| `\FirstUseUnresolved` | three |
| `\OutcomeCount` | 33 |
| `\OutcomeFamilies` | 25 |
| `\FrozenCount` | 15 |
| `\UnitExtracted` | 26 |
| `\UnitAbsent` | 7 |
| `\UnitOpen` | 0 |
| `\PrecisionExtracted` | 15 |
| `\PrecisionAbsent` | 18 |
| `\PrecisionOpen` | 0 |
| `\CostOpen` | 2 |
| `\ConsistencyOpen` | 0 |
| `\FollowEntries` | 12 |
| `\FollowIDs` | 10 |
| `\CitedCount` | 123 |
| `\ContextCount` | 225 |
| `\BibliographyCount` | 348 |
| `\BackgroundCount` | 83 |
| `\UpdateEntries` | 30 |
| `\UpdateIDs` | 26 |
| `\CurrentLabels` | 377 |
| `\PendingLabels` | 254 |
| `\ChannelRows` | 446 |
| `\OldLabels` | 359 |
| `\OldPending` | 271 |
| `\UnconfirmedText` | 27 |
| `\FollowupRoutes` | 122 |

## Authority matrix (auto-extracted)

- Reports: **19** · cells with codes: **122** · witnesses: **122** · orphans attached: **0**
- Per column: {'round': 33, 'branch': 20, 'buy': 25, 'content': 12, 'adopt': 22, 'operation': 6, 'rule': 4}
- Codes: {'A': 25, 'C': 25, 'E': 8, 'H': 1, 'S': 42, 'T': 14, 'V': 4, 'X': 3}
- Missing url: 0 · missing locator: 0
- Reports: Red Queen GM, SEAL, Self-Rewarding LM, Promptbreeder, Darwin GM, Huxley GM, Hyperagents, Mendel GM, STOP, SICA, Gödel Agent, Skill∞, EvoAlloc, Self-referential matrix, Self-referential learner, EPOCH, RecurIR, MetaSkill-Evolve, BoxBox

