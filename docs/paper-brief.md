# Paper brief — Intervention Decisions in Recursive Self-Improvement: A Critical Survey of Evidence and Evaluation Designs

> Auto-extracted from `main.tex` by `paper_brief.py`. Treat as a draft; verify every line against the manuscript before publishing.

## Story atoms

- **Title**: Intervention Decisions in Recursive Self-Improvement: A Critical Survey of Evidence and Evaluation Designs
- **Author line**: `Anonymous Author(s)` · anonymous = **True**
- **Keywords**: recursive self-improvement, metareasoning, adaptive operator selection, value of information, intervention timing

## Abstract (verbatim, cleaned)

> Should a recursively improving system generate another candidate, buy evidence or change direction? We examine 19 reports in depth and synthesize 33 outcome contrasts from 25 research families. In HGM, a parent sampler allocates an authorized expansion. Comparing samplers leaves the funding decision open. In MedRSI, admission thresholds affect both the set of tools and when they qualify. Diagnosis can displace training or prevent repairs from starting. Disclosure at a paid snapshot captures only the responses still possible there. A memory program can improve continuation while combining imported records with later writes. On a templated repair benchmark, changing which tasks retrieve a skill also changed subsequent admissions. We show how to compare a single dispatch, an information purchase and an initialization by intervening where the alternatives first diverge. Net recovery with failed loads under a common pre-load deadline remains unresolved in the evidence reviewed. Source checks were editorial. Independent readings and reader evaluation remain outstanding.

## Contributions (from the Contributions subsection)

1. Authorization and adoption. In HGM, the parent sampler acts after the gate approves expansion. Changing a gate can alter the type of work funded or the set of tools admitted. The operation map locates each decision.
2. Purchase and response. The value of diagnosis depends on the work it displaces and who can still use the result. We distinguish purchasing evidence, disclosing it throughout a paid route and disclosing it at an already paid state.
3. Inheritance and use. A program gain can combine imported records, continued writing and selective retrieval. We show how to separate these contributions and when recovery must be timed from before loading.

## Outline

- Introduction
  - The question left open by existing surveys
  - Contributions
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

## Figures

| # | id | Caption | Alt |
| ---: | --- | --- | --- |
| 1 | `decision-commitments` | Three commitments at an improvement checkpoint. Classify the expenditure by the opportunity it buys at the declared level. | A shared checkpoint branches into continuation, investigation, and redirection. |
| 2 | `fig02-recursive-dependency` | Two routes from an edit to a later improvement decision. Promptbreeder passes on a mutation prompt. In Skill∞, a revised condition for keeping a tied candidate is subsequently invoked. | The first panel traces prompt inheritance. The second traces an eligibility rule from its revision to a later choice. |
| 3 | `hgm-dispatch` | HGM separates dispatch from target selection. The proposed first-tie experiment varies one expenditure while preserving the target rules and subsequent controller. | The upper panel traces dispatch to the parent or evaluation sampler. The lower panel compares one expansion with one evaluation at the same deadline. |
| 4 | `embrsi-enrollment` | EmbRSI comparisons start before purchase or at a paid snapshot. Deployment retains all assigned positions. The paid fork varies proposer access on the later positions. | Two deployment paths compare direct repair and paid diagnosis. The third path begins after purchase and varies disclosure. |
| 5 | `sim-restoration` | Proposed Full SIM comparisons. Matched post-load time tests initialization. Starting before loading captures recovery costs and failures. | One arm restores structured records and one starts empty. Both use the same destination and target-store rules. |
| 6 | `evidence-collections` | Units of retrieval, screening, authority coding and outcome synthesis. The collections overlap and their counts are not additive. | Separate cards distinguish discovery records, provisional family labels, coded reports and outcome contrasts. |
| 7 | `checkpoint-design` | At one save, compare affordable actions (A) or activation now versus after one round (B). Retain lost activation opportunities. Estimate effects across saves using independent eligible histories. | Panel A compares continuation, a paid probe with a prespecified response, and switching. Panel B compares immediate use of the same frozen candidate with use after one incumbent round, with a declared fallback. |
| 8 | `fig:#3` | #4 |  |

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

