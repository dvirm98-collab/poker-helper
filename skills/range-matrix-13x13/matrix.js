// range-matrix-13x13 – accessible, screen-fitting 13x13 hand matrix. No dependencies.
const R = 'AKQJT98765432';
export const COLORS = { ALLIN: '#c8372d', RAISE: '#e27c5c', BET: '#eaa46a', CALL: '#5d9e5d', CHECK: '#5d9e5d', FOLD: '#4a76ad' };
export const INITIAL = { ALLIN: 'A', RAISE: 'R', BET: 'B', CALL: 'C', CHECK: 'X', FOLD: 'F' };
export const ORDER = ['ALLIN', 'RAISE', 'BET', 'CALL', 'CHECK', 'FOLD'];

export const className = (i, j) => i === j ? R[i] + R[i] : i < j ? R[i] + R[j] + 's' : R[j] + R[i] + 'o';
const top = f => ORDER.reduce((b, a) => (f[a] || 0) > (f[b] || 0) ? a : b, 'FOLD');

export function matrixHTML(cells, { simple = false, selected = 'AA' } = {}) {
  let h = '<div class="mxg">';
  for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) {
    const k = className(i, j), c = cells[k], on = c && c.n;
    const label = k + ': ' + (on ? ORDER.filter(a => c.f[a] > .005).map(a => a + ' ' + Math.round(c.f[a] * 100) + '%').join(', ') + ' · אקוויטי ' + Math.round(c.eq * 100) + '%' : 'לא בטווח');
    const fill = !on ? '' : simple ? 'background:' + COLORS[top(c.f)]
      : '';
    const bars = on && !simple ? '<span class="bars">' + ORDER.filter(a => c.f[a] > .005).map(a => '<b style="flex:' + c.f[a].toFixed(3) + ';background:' + COLORS[a] + '"></b>').join('') + '</span>' : '';
    h += '<div class="mxc' + (on ? '' : ' out') + '" data-h="' + k + '" role="button" tabindex="' + (k === selected ? 0 : -1) + '" aria-label="' + label + '" title="' + label + '" style="' + fill + '">' + bars +
      '<span class="lb" aria-hidden="true">' + k + (on && simple ? '<small>' + INITIAL[top(c.f)] + '</small>' : '') + '</span></div>';
  }
  return h + '</div>';
}

export function bindMatrix(root, onSelect) {
  root.addEventListener('click', e => { const c = e.target.closest('[data-h]'); if (c) onSelect(c.dataset.h); });
  root.addEventListener('keydown', e => {
    const c = e.target.closest('[data-h]'); if (!c) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); return onSelect(c.dataset.h); }
    const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -13, ArrowDown: 13 }[e.key]; if (!d) return;
    e.preventDefault(); const all = [...c.parentNode.children], i = all.indexOf(c), j = i + d;
    if (j < 0 || j >= 169 || (Math.abs(d) === 1 && ((j / 13) | 0) !== ((i / 13) | 0))) return;
    c.tabIndex = -1; all[j].tabIndex = 0; all[j].focus();
  });
}

// QA helper: every in-range cell's frequencies must sum to 1
export const checkSums = cells => Object.entries(cells).filter(([, c]) => c.n && Math.abs(Object.values(c.f).reduce((s, x) => s + x, 0) - 1) > .005).map(([k]) => k);
