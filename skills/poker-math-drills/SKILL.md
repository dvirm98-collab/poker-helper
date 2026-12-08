---
name: poker-math-drills
description: Exact poker math helpers (outs and the corrected rule of 2/4, required equity, combos with blockers, MDF/alpha/bluff share, SPR, Malmuth-Harville ICM, bubble factor and risk premium) plus a drill generator that asks one question, waits for the answer and grades by math only. Use when teaching or checking poker math in any app or tutor prompt.
---

# Poker math drills

## Inputs → outputs (math.js)
| function | inputs | returns |
|---|---|---|
| `outsOne(o, unseen=47)` | outs | exact chance on the next card |
| `outsTwo(o)` | outs | exact chance flop→river |
| `rule24(o, cards)` | outs, 1 or 2 | rule estimate; above 8 outs with 2 cards: `o*4-(o-8)` |
| `reqEq(call, pot, bet)` | sizes | `call/(pot+bet+call)` |
| `impliedX(call, pot, eq)` | sizes, equity | extra BB needed: `call/eq-(pot+call)` |
| `combos(a, b, suited, blockedA, blockedB)` | ranks, blocked counts | number of combos |
| `mdf(pot,bet)` / `alpha(pot,bet)` / `bluffShare(pot,bet)` | sizes | `P/(P+B)` / `B/(P+B)` / `B/(P+2B)` |
| `icmEV(stacks, payouts)` | arrays | $EV per player (Malmuth-Harville) |
| `bubbleFactor(stacks, payouts, me, vs)` | arrays, indexes | `{bf, req}` for an even all-in |
| `riskReq(bf, risk, win)` | numbers | `bf*risk/(bf*risk+win)` |

## Teaching order (for any tutor prompt)
1. Formula · 2. one-line intuition · 3. worked example with numbers · 4. one exercise, then **stop and wait**.
Grade only by the math/EV, never by the hand's outcome. Keep α (fold share a bluff needs) separate from the bluff share in a polarised range.
