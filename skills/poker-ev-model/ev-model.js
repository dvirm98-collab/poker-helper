// poker-ev-model – approximate EV (in BB, relative to folding) for each option in a spot.
// Extracted from the poker tournament helper. No dependencies.

export function evOpt(P, o) {
  const Rp = Math.max(.5, Math.min(1.05, .5 + (P.eq - .3) * 1.5)) * (P.ip ? 1 : .9);
  const R = P.river ? 1 : P.pre ? Rp : P.ip ? .95 : .82;
  const t = Math.min(P.tc || 0, P.stack);
  if (o.code === 'FOLD') return 0;
  if (o.code === 'CHECK') return P.eq * R * P.pot;
  const sd = P.vAllin || P.river; // no more betting: equity realised in full
  if (o.code === 'CALL' || o.code === 'LIMP') {
    const all = P.stack <= t + 1e-9;
    return (all || sd ? P.eq : P.eq * R) * (P.pot + t) - t;
  }
  const a = Math.max(t, Math.min(o.amt, P.stack)), d = Math.max(0, a - t), all = a >= P.stack - 1e-9;
  if (P.vAllin) return P.eq * (P.pot + t) - t;
  const heur = c => Math.max(.02, Math.pow(P.eq, 1 + 1.2 * (1 - c)));
  let c, eqc;
  if (P.pre && P.nb != null && !(P.tc > 1)) { // open / shove: fold equity from the players behind
    const sz = a + (P.posted || 0), k = Math.pow(2.3 / Math.max(2, sz), .6), qA = Math.min(.25, 1.1 / Math.max(5, sz));
    const qO = all ? qA : Math.min(.3, .09 * k), qB = all ? qA * 1.3 : Math.min(.45, .35 * k);
    c = 1 - Math.pow(1 - qO, Math.max(0, P.nb - 1)) * (1 - qB);
    eqc = P.contF ? P.contF(0, all ? Math.max(.05, qA) : .2).eq || heur(c) : heur(c);
  } else {
    const cM = Math.max(.05, Math.min(.95, .85 * (P.pot + a - d) / (P.pot + a)));
    if (P.contF) { const k = P.contF(d / (P.pot + a + d), cM); c = k.c; eqc = k.eq; } else { c = cM; eqc = heur(c); }
    if ((P.opps || 1) > 1) c = P.pre ? 1 - (1 - c) * Math.pow(.94, P.opps - 1) : 1 - Math.pow(1 - c, P.opps);
  }
  const Rb = all || P.river ? 1 : R, f3 = P.pre && !all ? (P.tc > 1 ? .25 : .3) : 0;
  const e3 = f3 ? (P.contF ? P.contF(0, .04).eq : heur(.04)) : 0, g3 = f3 ? Math.max(-a, e3 * (2 * P.stack + P.pot) - P.stack) : 0;
  const imp = !all && !P.river ? Math.max(0, eqc - .55) * .5 * Math.min(P.stack - a, P.pot + a + d) : 0;
  return (1 - c) * P.pot + c * (f3 * g3 + (1 - f3) * (eqc * Rb * (P.pot + a + d) - a + imp));
}

export function evPack(P, opts, user) {
  const list = opts.map(o => ({ label: o.label || o.code, ev: Math.round(evOpt(P, o) * 10) / 10 }));
  let best = 0; list.forEach((x, i) => { if (x.ev > list[best].ev) best = i; });
  return { list, best, user, loss: Math.max(0, list[best].ev - list[user].ev) };
}

export const LABELS = { best: 'החלטה מצוינת', fine: 'סבירה', small: 'אי-דיוק קטן', mistake: 'טעות', big: 'טעות גדולה' };
export function qLabel(loss, pot) {
  const r = loss / Math.max(1, pot);
  return loss < .05 ? 'best' : r < .05 ? 'fine' : r < .15 ? 'small' : r < .4 ? 'mistake' : 'big';
}
