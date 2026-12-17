# Teaser & social card — design record

> **v4 (2026-12-17): illustrated base + typographic overlay, framed like a board card.** The AI-assisted illustration (robot, icon card, three lanes) stays; a rounded ink frame (radius 30, border 2.8 px), a transparent ground for the PNG corners and a light cream grade (`brightness 1.03`, `saturate .96`, cream overlay 12%) make its paper sit in the same `#FFF8E9` field as the README boards. Text overlay: Fraunces 56/57 headline with the three commitment colours, Inter 600 17 mixed-case sub-line, JetBrains Mono 15 eyebrow / meta, Inter 700 15 pills, Fraunces 20/25 card copy (right-aligned, clear of the illustration), italic Fraunces 19.5 quote + Inter 600 13.5 counts / JetBrains Mono 13 meta in the footline. Built by `teaser_build_v4.py` (archived in `assets/derived/teaser-v2/`), rendered through headless Chromium at 1× / 2×.
>
> *Note: a flat-vector alternative (v3, `teaser_v3.py`) was tried the same day and retired — it replaced the robot with abstract shapes and read colder than the illustration.*

## Reference images (style only)

1. Manuscript Figure 1 illustration (warm paper + navy ink + robot)
2. Manuscript Figure 4 illustration (same family)

## Prompt — candidate A (chosen)

> Wide 16:9 editorial scientific illustration on warm cream paper. The attached images are STYLE REFERENCES ONLY: match their hand-inked dark navy outlines, soft gouache fills, gentle paper grain, rounded friendly white robot mascot, and muted sea-green / ochre-amber / clay-rose accent palette. Create a new composition: on the left third, a small cute rounded white robot (navy ink outline) stands beside a rounded white dashboard card showing four tiny unlabeled icon rows (a gear, a magnifier, a stack of cards, a coin). From a glowing checkpoint node at the card's right edge, three colour-coded hand-drawn paths fan out to the right and lead into three rounded panels stacked vertically: top panel in muted sea green shows a tiny conveyor line producing stacked blank candidate cards; middle panel in ochre amber shows a large magnifying glass examining a diagnostic sheet next to a small hourglass; bottom panel in clay rose shows a branching path with three memory capsules being loaded onto a second track. Flat editorial infographic style, clean composition, generous empty margins at the top and bottom edges and clear flat empty space beside each panel where labels will be added later. Absolutely no text, no letters, no numbers, no logos, no watermark, no signature.

## Prompt — candidate B (not used; kept for archive)

> Wide 16:9 editorial scientific illustration on warm cream paper. The attached images are STYLE REFERENCES ONLY: match their hand-inked dark navy outlines, soft gouache fills, subtle paper grain, rounded friendly white robot mascot, and muted sea-green / ochre-amber / clay-rose palette. New composition, three vertical rounded panels side by side filling the right three quarters of the canvas: left vertical panel with muted sea-green border shows a small robot hand feeding blank candidate cards into a compact conveyor; middle vertical panel with ochre-amber border shows a big magnifying glass inspecting a diagnostic sheet with a tiny hourglass; right vertical panel with clay-rose border shows a little branching tree with three memory capsules sliding onto another rail. On the far left of the canvas, a glowing checkpoint capsule with a small robot beside it sends three curved hand-drawn coloured wires into the three panels. Clean flat editorial infographic, balanced spacing, wide empty band across the top for a headline and a thin empty band along the bottom, clear flat empty plates beneath each panel for labels. Absolutely no text, no letters, no numbers, no logos, no watermark, no signature.

## Overlay copy (chosen — v4)

Re-set in the identity type system (Fraunces / Inter / JetBrains Mono, same scale family as the README boards and the site):

- Eyebrow (JetBrains Mono 600 15, tracking .08em, sea green): `A CRITICAL SURVEY · MANUSCRIPT UNDER REVIEW`
- Top right (JetBrains Mono 600 15, tracking .07em, muted): `ANONYMOUS AUTHOR(S) · 2026`
- Title (Fraunces Display 56/57, tracking −0.016em; three words in the three commitment colours, last word italic):
  `Should a system ` **continue,** (sea green) / `investigate,` (ochre) ` or ` *redirect?* (clay, italic)
- Sub-line (Inter 600 17, mixed case, muted): `Intervention Decisions in Recursive Self-Improvement`
- Lane labels (Inter 700 15, tracking .07em, white, 32 px pill): **CONTINUE** · **INVESTIGATE** · **REDIRECT**
- Lane copy (Fraunces Display 20/25, white, right-aligned to the card's inner edge): *Give the incumbent another opportunity* · *Buy evidence before deciding* · *Change branch, operator, or target*
- Bottom bar (white, ink hairline, radius 18): italic Fraunces 19.5 `Intervene where the alternatives first diverge.` · Inter 600 13.5 mixed `19 reports · 33 outcome contrasts · 25 research families` · JetBrains Mono 600 13 `19 × 7 authority matrix · 122 coded cells`
- Colours: ink `#172444`, sea green `#2F7A63`, ochre `#8B5F1D`, clay `#AC594C`, muted `#5A6378`, white `#FFFDF8`; paper ground `#F6EFE2`.

## Social card (1280 × 640 — v4)

Same illustration (base shifted right, paper veil over the robot), same type system: Fraunces 58 three-line question (`When should a system` / `generate, investigate,` / `or redirect?`, coloured per commitment, *redirect?* italic), three pill labels (Inter 700 14.5), Inter 600 16 mixed-case sub-line, Inter 600 14.5 counts, JetBrains Mono 600 13 footer `Anonymous author(s) · 2026 · companion repository & interactive authority matrix`. Small labels were enlarged and set in mixed case on 2026-12-17 (v2.1) for legibility.

## Export

- Canvas 1280×720 (CSS px) → `teaser.png` (1×) and `teaser-2x.png` (2×, 2560×1440); `teaser-web.webp` 1600×900.
- Social card 1280×640 → `social-preview-1280x640.png` (gradient veil on the left for legibility; same base illustration).
