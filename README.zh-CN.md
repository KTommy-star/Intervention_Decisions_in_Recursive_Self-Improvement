<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo/logo-dark.svg">
    <img src="assets/logo/logo.svg" width="520" alt="Intervention Decisions in Recursive Self-Improvement">
  </picture>

  # 递归自我改进中的干预决策

  **一个自改进系统，应该生成新候选、花钱买证据，还是改变方向？**
  *一份关于证据与评估设计的批判性综述*

  <a href="README.md">English</a> · <strong>简体中文</strong>

  <a href="assets/readme/masthead.svg" title="打开原图" target="_blank" rel="noopener">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/masthead-dark.svg">
    <img src="assets/readme/masthead.svg" width="100%" alt="A critical survey · manuscript under review · 19 reports · 33 outcome contrasts · 25 research families · 122 coded cells">
  </picture>
  </a>

  [![Status](https://img.shields.io/badge/status-manuscript%20under%20review-yellow?style=flat-square)](#news)
  [![Website](https://img.shields.io/badge/website-live-2F7A63?style=flat-square&logo=githubpages&logoColor=white)](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/)
  [![License](https://img.shields.io/badge/license-MIT%20%2B%20CC%20BY%204.0-lightgrey?style=flat-square)](#license)
  [![PRs](https://img.shields.io/badge/PRs-welcome-2F7A63?style=flat-square)](#contributing)

  [**访问在线网站 ↗**](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/) · [概述](#overview) · [三项决策](#01--下一次机会的三个去处) · [实例](#02--替代方案首次分岔之处) · [权限矩阵](#03--权限矩阵) · [设计](#05--设计缺失的比较) · [引用](#08--引用)

  <br>

  [![Teaser：一个改进检查点 + 机器人图标卡分岔为三条彩色轨道——继续、调查、转向](assets/teaser/teaser-web.webp)](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/)
</div>

<a id="overview"></a>
## 概述

> **TL;DR** —— 在检查点上，递归自改进系统可以把下一次机会花在三种承诺上：**继续** 现有方向、**调查**（购买证据），或 **转向** 另一分支、算子或目标。我们深度审计 **19 份报告**，综合来自 **25 个研究家族** 的 **33 个结果对照**，把每一项承诺追到替代方案首次分岔之处，并说明现有证据能——以及不能——支持哪些比较。

**19 份深度报告 · 33 个结果对照 · 25 个研究家族**

<p align="center">
  <a href="assets/readme/stats.svg" title="打开原图" target="_blank" rel="noopener">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/stats-dark.svg">
    <img src="assets/readme/stats.svg" width="92%" alt="19 份深度报告 · 33 个结果对照 · 25 个研究家族 · 19×7 矩阵 133 格中 122 格已编码">
  </picture>
  </a>
</p>

> ⚠️ **证据状态。** 来源核查属于编辑性质；独立阅读与读者评估尚未完成。标记为未决的字段，表示提取不完整或与来源的匹配存在不确定性。

**仓库里有什么**

| | |
| --- | --- |
| [**在线网站 ↗**](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/) · [`site/index.html`](site/index.html) | **可交互的配套网站**（GitHub Pages 静态部署，支持右上角 EN / 中文 切换）：三项决策 → 实例舞台 → 19 × 7 权限矩阵（筛选、搜索、见证抽屉、`#cell-…` 深链）→ 证据速览 → 评估设计 → 未决问题 → 清单与图版 |
| [`site/data/authority-matrix.json`](site/data/authority-matrix.json) | 证据矩阵的数据层：**122 个编码单元格**，每格都带见证句、定位、来源链接与机制编号 |
| [`assets/figures/`](assets/figures) · [`assets/teaser/`](assets/teaser) · [`assets/readme/`](assets/readme) | 七张插画风图版（PNG + WebP）、主视觉、社交卡、Logo，以及 README 矢量卡片（亮 / 暗双主题） |
| [`docs/paper-brief.md`](docs/paper-brief.md) | 自动抽取的故事原子：摘要、贡献、提纲、图注、数字宏表、矩阵统计 |
| [`docs/constraints.md`](docs/constraints.md) · [`docs/asset-provenance.md`](docs/asset-provenance.md) · [`docs/data-dictionary.md`](docs/data-dictionary.md) | 事实账本与匿名规则 · 素材来源 · 数据字典 |
| [`scripts/`](scripts) | `paper_brief.py` · `extract_matrix.py` · `bind_site_data.py` · `inline_site_assets.py` · `generate_readme.py` · `repo_audit.py` · `check_links.py` |

<a id="news"></a>
### 动态

- **2026-12-16** —— **v0.1 匿名版发布**：仓库、机器可读的权限矩阵（19 × 7；122 格）、七张插画图版与主视觉。
- **2026-12-16** —— **v0.4 — 网站上线**：部署到 GitHub Pages（纯静态、不用服务器）→ [`ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/`](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/)，地址是干净的目录路径，不带 `index.html`。
- **2026-12-16** —— **v0.3.2 单文件自包含**：`site/index.html` 把全部图片内联为 data URI（约 2 MB），即使预览环境不提供同目录素材也能完整显示；图片仍可点击放大，灯箱、抽屉与 JSON 下载在孤立文件下也全部可用。
- **2026-12-16** —— **v0.3.1 可读性**：README 中所有图片点击都能打开大图（矩阵改为大字版矢量卡片，点击看 2× 全表）；站点矩阵字号加大（行名 16px、chip 33px），图片改为真链接并加放大角标。
- **2026-12-16** —— **v0.3 与图版同底色的重设计**：整站改为与论文插画一致的纸面——近白纸底、米色卡片、墨蓝描边与海绿 / 赭黄 / 陶红软底；保留实例舞台、矩阵浏览器、敏感性交互、图版灯箱与中英文切换。
- **2026-12-16** —— **v0.2 网站重设计**：实例舞台、交互式矩阵浏览器、单一家族敏感性小交互、图版灯箱。稿件审稿中（Anonymous Author(s)）。

<a id="01--下一次机会的三个去处"></a>
## 01 — 下一次机会的三个去处

按这笔支出在既定层级上买到的机会来分类。同一个程序可以身兼数职；当操作与目标一起选定时，承诺是联合的。

<p align="center">
  <a href="assets/readme/board-decisions.svg" title="打开原图" target="_blank" rel="noopener">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/board-decisions-dark.svg">
    <img src="assets/readme/board-decisions.svg" width="100%" alt="下一次机会的三个去处：Continue、Investigate、Redirect">
  </picture>
  </a>
</p>

| | 支柱 | 这项承诺 | 它提出的问题 |
| --- | --- | --- | --- |
| ![Continue](https://img.shields.io/badge/CONTINUE-2F7A63?style=for-the-badge) | **继续（Continue）** | 给既定的现有方向又一次机会。 | 选定一个接收者，是否能决定下一次支出？在 HGM 中，给定 gate 先决定展开还是评估，然后父节点采样器才行动。 |
| ![Investigate](https://img.shields.io/badge/INVESTIGATE-A8762A?style=for-the-badge) | **调查（Investigate）** | 在下一步决策之前，投入资源获取或检查证据。 | 诊断挤占了什么？付款之后谁还能响应？一份付费快照固定住了一段必须在评估“购买”时保持可变的历史。 |
| ![Redirect](https://img.shields.io/badge/REDIRECT-AC594C?style=for-the-badge) | **转向（Redirect）** | 在既定层级上，把资源投向另一分支、算子、目标或机制。 | 能继承什么？恢复必须在何时计时？继承取决于对象、用途与恢复成本。 |

![图 1：改进检查点上的三种承诺](assets/figures/fig01-decision-commitments.webp)](assets/figures/fig01-decision-commitments.png)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
    <img src="assets/readme/divider.svg" width="86%" alt="section divider">
  </picture>
</p>

<a id="02--替代方案首次分岔之处"></a>
## 02 — 替代方案首次分岔之处

| 实例 | 首次分岔 | 数字说了什么 |
| --- | --- | --- |
| **HGM —— 谁来决定花钱？** | 给定 gate 在 *任何父节点采样器行动之前* 就承诺了机会。 | 门控规则：当 `N_t^α ≥ \|T_t\|` 时展开，否则评估。首平局设计在同一截止期限强制“一次展开 vs 一次评估”。 |
| **EmbRSI —— 诊断的价格** | 购买之前——或者在付费快照处。 | 1,080 个指派位置 · 892 个付费分叉位置 · 预算 *b* 下：5,640 步诊断、省下 142 步（净 +5,498）· C − A = −0.09 [−0.28, 0.00] |
| **Full SIM —— 恢复的成本** | 加载之前：加载后再开始计时，会漏掉失败恢复与恢复成本。 | 10 个 harness × 10 轮目标优化 · **+2.36** 留出 TB4 分（95% CI 1.05–3.68；9/10 对）· 含失败加载的净恢复仍未解决 |

<a id="03--权限矩阵"></a>
## 03 — 权限矩阵

**19 份报告 × 7 列**（轮次 round · 分支 branch · 操作 operation · 购买 buy · 内容 content · 采纳 adopt · 规则 rule）· 133 格中 **122 格已编码** · **122 个见证段落**，每段都带一手来源定位。

<p align="center">
  <a href="docs/screenshots/authority-matrix-2x.png" title="Open the full 19 × 7 matrix table (2× PNG)" target="_blank" rel="noopener">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/readme/board-matrix-dark.svg">
      <img src="assets/readme/board-matrix.svg" width="100%" alt="Authority matrix preview: six reports by seven authority columns with coded cells — click to open the full 19 × 7 table">
    </picture>
  </a>
</p>

上图为 19 份报告中的 6 份——**点击打开完整的 19 × 7 表格（2× 高清）**（[`authority-matrix-2x.png`](docs/screenshots/authority-matrix-2x.png)）；可筛选、可点击的交互版已部署在 [`ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/`](https://ktommy-star.github.io/Intervention_Decisions_in_Recursive_Self-Improvement/)。

| 编码 | 含义 | 编码 | 含义 |
| --- | --- | --- | --- |
| **T** | 规定日程 | **E** | 搜索过程中写出的规则 |
| **C** | 约束或强制操作 | **H** | 实验者 |
| **S** | 在备选之间做选择的给定规则 | **V** | 后续调用被修改的规则 |
| **A** | 有裁量权的智能体或学习策略 | **X** | 任务级操作 |

破折号 `–` 表示在改进层级上没有定位到见证。在交互版中，可按编码高亮、搜索报告、点击任意单元格读取见证句与定位；深链与 PDF 超链接一一对应（`#cell-<key>-<col>-<CODE>`）。数据见 [`site/data/authority-matrix.json`](site/data/authority-matrix.json)。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
    <img src="assets/readme/divider.svg" width="86%" alt="section divider">
  </picture>
</p>

<a id="04--现有证据能说明什么"></a>
## 04 — 现有证据能说明什么

- **选定接收者，并不能决定下一次支出。** 在 HGM 中，授权先于父节点抽取；其他控制器可能把操作与目标一起选定，准入也可能是独立决策。
- **诊断会挤占工作——并改变谁还能响应。** 测得多一点，同一轮训练就少一点；为证据付款可能让后续任务无法开始；付费快照已经把被放弃的机会计入其中。
- **继承取决于对象、用途与恢复成本。** MemEvolve 的内部存储从空开始；Full SIM 的记录随 harness 到来并持续变化；MedRSI 通过注册让工具可被后续工具调用。
- **共享输入上的行为，不是部署回报。** 观察到的动作是行为证据；部署后的动作会改变接下来的输入——对排序、对诊断的响应、对继承技能的检索都是如此。
- **单一家族敏感性（§4.5）。** 移除 CoEvo-RSI 会失去训练挤占、冻结评判器与宿主重放比较；没有 EmbRSI，共享付费分叉与错过的开始消失；移除 SIM，配对程序增益消失。

<a id="05--设计缺失的比较"></a>
## 05 — 设计缺失的比较

| | 设计 | 固定什么、收取什么 |
| --- | --- | --- |
| **D1** | **在获授权的 gate 处调度** | 登记第一个平局；覆盖 gate 一次（一次展开 vs 一次评估），固定目标规则与控制器，在同一截止期限打分。需要调度前的覆盖权限。 |
| **D2** | **信息购买** | 把直接行动与遮蔽、可见的付费路线三者相比；在一次可行响应成本附近调整配额；按净回报选择；追踪被挤占的行动与还能响应的读者。 |
| **D3** | **初始化与恢复** | 在同一批外生任务上配对来源存储与空存储，检索与写入规则一致；从加载前开始计时并保留失败加载记录。 |
| **D4** | **在同一次存档上比较可负担的行动** | 继续 vs 带预设响应的付费探针 vs 切换；或“立即启用”vs“经过一轮现有方向后启用”（带声明回退）。保留被放弃的启用机会。 |

![图 7：检查点对照设计](assets/figures/fig07-checkpoint-design.webp)](assets/figures/fig07-checkpoint-design.png)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
    <img src="assets/readme/divider.svg" width="86%" alt="section divider">
  </picture>
</p>

<a id="06--证据仍悬而未决之处"></a>
## 06 — 证据仍悬而未决之处

- **在共同的加载前截止期限下，含失败加载的净恢复**，在所回顾的证据中仍未解决。
- **仅靠来源记录初始化是否被识别**（对 Full SIM 而言）：在报告的程序里，导入记录与后续写入是合在一起的。
- **独立读者评估**：决策工作表的独立阅读尚未完成。
- **编辑性范围。** 样本是目的性的（purposive）；未写入文档的权限仍然未知；首次使用判断只适用于指定的对象与版本。

<p align="center">
  <a href="assets/readme/quote-card.svg" title="打开原图" target="_blank" rel="noopener">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/quote-card-dark.svg">
    <img src="assets/readme/quote-card.svg" width="100%" alt="Intervene where the alternatives first diverge, and follow the later choices that divergence can change. §6.3">
  </picture>
  </a>
</p>

> *“在替代方案首次分岔的地方干预，并追随这一分岔所能改变的后续选择。”* —— §6.3

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
    <img src="assets/readme/divider.svg" width="86%" alt="section divider">
  </picture>
</p>

<a id="07--十九份报告"></a>
## 07 — 十九份报告清单

<details>
<summary><b>展开 19 份报告（按权限列编码 · 一手来源）</b></summary>

| # | 报告 | 各列编码 | 来源 |
| ---: | --- | --- | --- |
| 01 | **Red Queen GM** | round T/C · branch S · buy S · content S · adopt S | [来源](https://arxiv.org/abs/2606.26294v3) |
| 02 | **SEAL** | round T/A · branch C · buy C · adopt S | [来源](https://arxiv.org/abs/2506.10943v2) |
| 03 | **Self-Rewarding LM** | round T/S · branch C · buy C · adopt S | [来源](https://arxiv.org/abs/2401.10020v1) |
| 04 | **Promptbreeder** | round T/H · branch S · operation S · buy C · adopt C | [来源](https://arxiv.org/abs/2309.16797) |
| 05 | **Darwin GM** | round T/C · branch C/S · buy C/S/A · content A · adopt S | [来源](https://arxiv.org/abs/2505.22954v3) |
| 06 | **Huxley GM** | round C · branch S · buy S · content S · adopt S | [来源](https://arxiv.org/abs/2510.21614v1) |
| 07 | **Hyperagents** | round T/C · branch S/E · buy C/A · content A · adopt S · rule V | [来源](https://arxiv.org/abs/2603.19461v2) |
| 08 | **Mendel GM** | round C · branch S · operation S · buy S · content S · adopt S | [来源](https://arxiv.org/abs/2608.07645) |
| 09 | **STOP** | round T/E · branch E · operation E · buy E · adopt S/E · rule V | [来源](https://arxiv.org/abs/2310.02304) |
| 10 | **SICA** | round T/A · branch S · operation A · buy A · content A · adopt C | [来源](https://arxiv.org/abs/2504.15228v2) |
| 11 | **Gödel Agent** | round A · operation A · buy A · content A · adopt A | [来源](https://arxiv.org/abs/2410.04444v4) |
| 12 | **Skill∞** | round C/A · branch A · buy C/A · content A · adopt S/E · rule V | [来源](https://arxiv.org/abs/2610.35434v1) |
| 13 | **EvoAlloc** | round T · branch S · buy S/A/E · adopt S · rule V | [来源](https://arxiv.org/abs/2610.12086v1) |
| 14 | **Self-referential matrix** | round T · branch C · buy C · adopt C | [来源](https://proceedings.mlr.press/v162/irie22b.html) |
| 15 | **Self-referential learner** | round T · branch S · buy C · adopt S | [来源](https://openreview.net/pdf?id=WAcLlCixQP7) |
| 16 | **EPOCH** | round T/S · branch S · operation S · buy C · adopt S | [来源](https://arxiv.org/abs/2610.17379v1) |
| 17 | **RecurIR** | round C · buy C · content A · adopt S | [来源](https://arxiv.org/abs/2611.18006v1) |
| 18 | **MetaSkill-Evolve** | round T/C/S · branch S/A · buy A · content S/A · adopt S | [来源](https://arxiv.org/abs/2607.05297v1) |
| 19 | **BoxBox** | round T/S/A · branch X · buy X · content X · adopt S/A | [来源](https://arxiv.org/abs/2611.09218v3) |
</details>

<a id="08--引用"></a>
## 08 — 引用

```bibtex
@misc{anonymous2026intervention,
  title  = {Intervention Decisions in Recursive Self-Improvement:
            A Critical Survey of Evidence and Evaluation Designs},
  author = {Anonymous Author(s)},
  year   = {2026},
  note   = {Manuscript under review}
}
```

接收后，引用将更新作者姓名与发表信息。见 [`CITATION.cff`](CITATION.cff)。

<a id="contributing"></a>
## 参与贡献

- **纠错** —— 请开 issue 指出章节、图或矩阵单元格（例如 `#cell-rsi010-buy-S`）以及确切的原文段落。
- **补充文献** —— 每个 PR 一条，只附一手来源，格式跟随目录。
- **矩阵变更** —— 重新生成 `site/data/authority-matrix.json` 与网站（`scripts/extract_matrix.py`、`scripts/bind_site_data.py`、`scripts/inline_site_assets.py`）。

详见 [`CONTRIBUTING.md`](CONTRIBUTING.md)。匿名审稿期间请仅使用 issue。

<a id="license"></a>
## 许可

代码 **MIT**（[`LICENSE`](LICENSE)）· 文本与图 **CC BY 4.0**（发表后或按出版方条款）。

> **证据状态。** 来源核查属于编辑性质；独立阅读与读者评估尚未完成。
