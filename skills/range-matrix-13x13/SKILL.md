---
name: range-matrix-13x13
description: Render an accessible 13x13 poker hand matrix (Range Splits) that always fits the screen, with mixed-frequency bars, action initials, aria-labels, roving keyboard focus and a legend. Use when a page must show a preflop or postflop strategy, EV or equity map per hand class.
---

# 13×13 range matrix

## Inputs
- `cells` – object keyed by class name (`AA`, `AKs`, `AKo` …) → `{n, f:{ACTION:share}, eq, ev}`; `f` shares must sum to 1.
- `view` – `st` (strategy bars) · `ev` · `eq` · `vr` (villain range weight)
- `simple` – true for beginners: one colour per cell plus the action initial (not colour alone).

## Outputs
- `matrixHTML(cells, opts)` → HTML string: `.mxg` grid of 169 `role="button"` cells, each with
  `aria-label`/`title` like `AKs: RAISE 70%, CALL 30% · אקוויטי 58%`.
- `bindMatrix(root, onSelect)` – click, Enter/Space and arrow-key navigation (roving `tabindex`).

## Layout rules (matrix.css)
- `width: min(100%, calc(100dvh - 210px))`, `aspect-ratio: 1/1`, `grid-template-rows: repeat(13, minmax(0,1fr))`
- Label font `clamp(7px, 2.3vw, 11px)`; the grid is `direction:ltr` even inside an RTL page.
- `[dir=ltr]{unicode-bidi:isolate}` so `-2.4BB` and `AKs` never flip in Hebrew text.

## Checks before shipping
- 169 cells, all focusable/clickable; every cell's shares sum to 100% (±0.5%).
- Grid fits 375×812 and 1000×620 with no scroll inside the grid.
