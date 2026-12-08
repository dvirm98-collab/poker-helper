---
name: poker-ev-model
description: Score every option in a poker decision (fold, check, call, bet/raise in several sizes, all-in) by approximate EV in big blinds, and label the user's choice by EV loss instead of by the hand's result. Use when building a trainer, hand replayer or feedback screen that must grade decisions without result-oriented wording.
---

# Poker EV model

## Inputs
- `P` – the spot:
  `{eq, pot, tc, stack, ip, river, pre, nb, posted, opps, vAllin, contF}`
  - `eq` hero equity vs villain range (0–1) · `pot` pot before hero acts (BB) · `tc` amount to call
  - `stack` hero's effective stack behind · `ip` in position · `river` / `pre` street flags
  - `nb` players still to act (preflop opens) · `posted` blind already in · `opps` opponents in the pot
  - `vAllin` villain is all-in (no fold equity, full realisation)
  - `contF(betFrac, maxShare)` optional → `{c, eq}`: share of villain range that continues and hero equity vs it
- `opts` – `[{code:'FOLD'|'CHECK'|'CALL'|'LIMP'|'BET'|'BIGBET'|'RAISE'|'ALLIN', amt, label}]` (amt = total put in)

## Outputs
- `evPack(P, opts, userIndex)` → `{list:[{label, ev}], best, user, loss}` – EV in BB relative to folding.
- `qLabel(loss, pot)` → one of: `best` / `fine` / `small` / `mistake` / `big` (Hebrew labels in `LABELS`).

## Rules it enforces
1. Feedback compares the chosen action's EV to the best action's EV. Never "you won" or "you lost".
2. When the chosen EV ≥ recommended EV, say the difference is negligible – the model is approximate.
3. Show every option with its size; numbers go in `<span dir="ltr">` inside RTL text.

## Use
```js
import {evOpt, evPack, qLabel} from './ev-model.js';
const r = evPack({eq:.42, pot:6, tc:2, stack:40, ip:true}, [
  {code:'FOLD'}, {code:'CALL'}, {code:'RAISE', amt:7}, {code:'ALLIN', amt:40}], 1);
console.log(r.list, qLabel(r.loss, 6));
```
Model limits: equity realisation is a fixed factor (IP .95 / OOP .82 postflop), a preflop raise is 3-bet 25–30% of the time, implied odds add a small bonus for strong non-all-in hands. It is a teaching estimate, not a solver.
