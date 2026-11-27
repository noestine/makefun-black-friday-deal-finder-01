// Filtering, sorting and hash state for the deal list. Pure functions, no DOM.

import { discountPct, savings } from './verdict.js';

export const DEFAULT_STATE = { q: '', cat: 'All', store: 'All', min: 0, sort: 'pct' };
export const SORTS = ['pct', 'saving', 'price', 'checked', 'store'];
export const MINS = [0, 20, 30, 40, 50];

export function applyFilters(deals, state) {
  const q = (state.q || '').trim().toLowerCase();
  const min = Number(state.min) || 0;
  return deals.filter((d) => {
    if (q !== '' && `${d.title} ${d.store} ${d.cat}`.toLowerCase().indexOf(q) === -1) return false;
    if (state.cat && state.cat !== 'All' && d.cat !== state.cat) return false;
    if (state.store && state.store !== 'All' && d.store !== state.store) return false;
    if (min > 0 && discountPct(d) < min) return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const key = SORTS.includes(sort) ? sort : 'pct';
  const rows = deals.slice();
  const by = {
    pct: (a, b) => discountPct(b) - discountPct(a),
    saving: (a, b) => savings(b) - savings(a),
    price: (a, b) => a.price - b.price,
    checked: (a, b) => String(b.checked).localeCompare(String(a.checked)),
    store: (a, b) => String(a.store).localeCompare(String(b.store)),
  }[key];
  // Array.prototype.sort is stable in Node/modern browsers: ties keep input order.
  rows.sort(by);
  return rows;
}

export function parseStateFromHash(hash) {
  const state = { ...DEFAULT_STATE };
  try {
    const raw = String(hash || '');
    if (!raw.startsWith('#/?')) return state;
    decodeURIComponent(raw.slice(3)); // throws on malformed %-encoding
    const params = new URLSearchParams(raw.slice(3));
    const q = params.get('q');
    if (q !== null) state.q = q;
    const cat = params.get('cat');
    if (cat !== null) state.cat = cat;
    const store = params.get('store');
    if (store !== null) state.store = store;
    const min = params.get('min');
    if (min !== null) {
      const n = Number(min);
      if (Number.isFinite(n)) state.min = Math.max(0, Math.min(50, n));
    }
    const sort = params.get('sort');
    if (sort !== null && SORTS.includes(sort)) state.sort = sort;
  } catch {
    return { ...DEFAULT_STATE };
  }
  return state;
}

export function stateToHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.cat && state.cat !== 'All') params.set('cat', state.cat);
  if (state.store && state.store !== 'All') params.set('store', state.store);
  if (state.min > 0) params.set('min', String(state.min));
  if (state.sort && state.sort !== 'pct') params.set('sort', state.sort);
  const query = params.toString();
  return query === '' ? '#/' : `#/?${query}`;
}
