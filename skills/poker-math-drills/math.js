// poker-math-drills – exact helpers used by the "math lab" of the poker helper. No dependencies.
export const outsOne = (o, unseen = 47) => o / unseen;
export const outsTwo = o => 1 - (47 - o) / 47 * (46 - o) / 46;
export const rule24 = (o, cards) => cards === 2 ? (o > 8 ? o * 4 - (o - 8) : o * 4) : o * 2;
export const reqEq = (call, pot, bet) => call / (pot + bet + call);
export const impliedX = (call, pot, eq) => Math.max(0, call / eq - (pot + call));
const C2 = n => n * (n - 1) / 2;
export function combos(a, b, suited = null, blockedA = 0, blockedB = 0) {
  if (a === b) return C2(4 - blockedA);
  const all = (4 - blockedA) * (4 - blockedB);
  const s = 4 - Math.max(blockedA, blockedB); // suited combos left (approx. when blockers share a suit)
  return suited === true ? s : suited === false ? all - s : all;
}
export const mdf = (pot, bet) => pot / (pot + bet);
export const alpha = (pot, bet) => bet / (pot + bet);
export const bluffShare = (pot, bet) => bet / (pot + 2 * bet);
export const spr = (stack, pot) => stack / pot;
export const riskReq = (bf, risk, win) => bf * risk / (bf * risk + win);

export function icmEV(st, pay) {
  const ev = Array(st.length).fill(0);
  const rec = (left, place, prob) => {
    if (place >= pay.length || !left.length) return;
    const tot = left.reduce((s, i) => s + st[i], 0);
    for (const i of left) {
      const p = prob * st[i] / tot; ev[i] += p * pay[place];
      if (place + 1 < pay.length) rec(left.filter(j => j !== i), place + 1, p);
    }
  };
  rec([...st.keys()].filter(i => st[i] > 0), 0, 1);
  return ev;
}
export function bubbleFactor(st, pay, me, vs) {
  const now = icmEV(st, pay)[me], r = Math.min(st[me], st[vs]);
  const w = st.slice(), l = st.slice(); w[me] += r; w[vs] -= r; l[me] -= r; l[vs] += r;
  const ew = icmEV(w, pay)[me], el = icmEV(l, pay)[me], bf = (now - el) / (ew - now);
  return { bf, req: bf / (bf + 1), win: ew, lose: el, now };
}
