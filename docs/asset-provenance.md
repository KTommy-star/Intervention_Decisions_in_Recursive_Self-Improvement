# Asset provenance — Intervention Decisions in Recursive Self-Improvement

> One row per visual/text asset. Update when an asset is replaced.

| File | Type | Source / tool | Prompt / original | Licence | Used in | Checked |
| --- | --- | --- | --- | --- | --- | --- |
| `assets/logo/logo.svg` · `logo-dark.svg` · `favicon.svg` | vector mark + wordmark | hand-built SVG (this repo) | — | original (CC BY 4.0) | README `<picture>`, site favicon | ☑ |
| `assets/teaser/teaser-base.jpg` (2688×1512) | illustration base (no text) | AI image generation, style references = manuscript figures 01 & 04 | `docs/teaser-prompt.md` | original (CC BY 4.0) | teaser overlay | ☑ |
| `assets/teaser/teaser-2x.png` (2560×1440) · `teaser.png` (1280×720) · `teaser-web.webp` (1600×900) | hero teaser | base illustration + manual typography overlay (HTML/CSS, headless render) | overlay copy in `docs/teaser-prompt.md` | original (CC BY 4.0) | README, site hero | ☑ |
| `assets/teaser/social-preview-1280x640.png` | social card | base illustration + typography overlay | `docs/teaser-prompt.md` | original | GitHub Social preview, `og:image` | ☑ |
| `assets/teaser/candidates/teaser-candidate-{a,b}.png` | raw candidates (2688×1536) | AI image generation | prompts in `docs/teaser-prompt.md` | original | archive only (not used) | — |
| `assets/figures/fig01…fig07.png` (1400 px wide) · `.webp` (1600 px wide) | manuscript illustrated figures | manuscript illustration set `RSI综述配图-插画风` (rendered with an AI image tool; typesetting per `IMAGEGEN-PROMPTS.md`) | prompts in the manuscript figure directory | as paper (CC BY 4.0 unless venue differs) | README, site, site gallery | ☑ |
| `docs/screenshots/authority-matrix.png` · `authority-matrix-2x.png` · `hero.png` · `hero-zh.png` | site screenshots (1× and 2×) | headless Chromium renders of the figure-native `site/index.html` (EN and 中文) | — | original | README, archive | ☑ |
| `assets/readme/masthead.svg` · `masthead-dark.svg` | README masthead strip (light / dark) | hand-built SVG (generated from a two-theme palette script) | — | original | README top via `<picture>` | ☑ |
| `assets/readme/stats.svg` · `quote-card.svg` · `divider.svg` (+ `-dark.svg`) | README vector boards (stats strip, pull-quote card, divider) | hand-built SVG, light + dark variants; self-contained paper field + ink outline | — | original | README body via `<picture>` | ☑ |
| `assets/readme/board-decisions.svg` · `board-decisions-dark.svg` | README three-decisions board | hand-built SVG vector board in the manuscript illustration palette | — | original | README §01 via `<picture>` | ☑ |
| `assets/readme/board-matrix.svg` · `board-matrix-dark.svg` | README matrix preview (6 of 19 reports, large type) | generated from `site/data/authority-matrix.json` (hand-built SVG, light + dark) | — | original | README §03 via linked `<picture>` → `docs/screenshots/authority-matrix-2x.png` | ☑ |
| `site/assets/teaser/*` · `site/assets/figures/*` · `site/assets/logo/*` | site copies | copies of the above (WebP/PNG) | — | same as above | companion site | ☑ |

## Typography & layout notes

- Teaser overlay uses `Avenir Next` / `Helvetica Neue` (macOS) at export time; text is rasterised into the PNG, so no font files are redistributed.
- Figure labels/typesetting were checked against `main.tex` captions (Figure 1–7) on 2026-12-16.
- Pending manuscript checks from the illustration set (`配图说明.txt`): Figure 4 phrasing about displaced work after payment; Figure 2 arrow between the Skill∞ review node and later candidate choice. Do not alter figures before the manuscript fixes these; the site uses the figures as-is and refers to the manuscript for authoritative wording.

## Third-party assets

None embedded. External links (arXiv / DOI) belong to their respective owners.
