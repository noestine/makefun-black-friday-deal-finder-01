// Entry module: wires the controls, renders the list or a deal page from the
// hash, and keeps the filter state in the hash. All data is local; the page
// makes zero network requests. Invalid deals are dropped before render.

import { deals, CATEGORIES } from './deals.js';
import { isValidDeal } from './verdict.js';
import { applyFilters, sortDeals, parseStateFromHash, stateToHash, DEFAULT_STATE } from './filters.js';
import { listPage, dealPage, missingPage } from './render.js';

const valid = deals.filter(isValidDeal);
const app = document.getElementById('app');
const controls = document.getElementById('controls');
const searchInput = document.getElementById('q');
const storeSelect = document.getElementById('store');
const sortSelect = document.getElementById('sort');
const catChips = document.getElementById('cat-chips');
const minChips = document.getElementById('min-chips');

const STORES = [...new Set(valid.map((d) => d.store))].sort();
const MINS = [0, 20, 30, 40, 50];

function countFor(list) {
  return list.length;
}

function buildControls() {
  catChips.innerHTML = ['All', ...CATEGORIES].map((c) => {
    const n = c === 'All' ? valid.length : countFor(valid.filter((d) => d.cat === c));
    return `<button type="button" data-cat="${c}" aria-pressed="${c === 'All'}">${c} (${n})</button>`;
  }).join('');
  storeSelect.innerHTML = ['All', ...STORES].map((s) => {
    const n = s === 'All' ? valid.length : countFor(valid.filter((d) => d.store === s));
    return `<option value="${s}">${s} (${n})</option>`;
  }).join('');
  minChips.innerHTML = MINS.map((m) => `<button type="button" data-min="${m}" aria-pressed="${m === 0}">${m === 0 ? 'Any discount' : '≥' + m + '%'}</button>`).join('');
  sortSelect.innerHTML = [
    ['pct', 'Best discount'],
    ['saving', 'Biggest saving'],
    ['price', 'Lowest price'],
    ['checked', 'Newest checked'],
    ['store', 'Store A–Z'],
  ].map(([v, label]) => `<option value="${v}">${label}</option>`).join('');
}

function syncControls(state) {
  searchInput.value = state.q;
  storeSelect.value = state.store;
  sortSelect.value = state.sort;
  for (const b of catChips.querySelectorAll('button')) {
    b.setAttribute('aria-pressed', String(b.dataset.cat === state.cat));
  }
  for (const b of minChips.querySelectorAll('button')) {
    b.setAttribute('aria-pressed', String(Number(b.dataset.min) === state.min));
  }
}

function readState() {
  return parseStateFromHash(location.hash);
}

function renderList(state) {
  controls.style.display = '';
  const filtered = applyFilters(valid, state);
  const sorted = sortDeals(filtered, state.sort);
  app.innerHTML = listPage(sorted, state);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = valid.find((d) => d.id === decodeURIComponent(match[1]));
    controls.style.display = 'none';
    document.title = `${found ? found.title : 'Not found'} | FRIDAY VAULT`;
    app.innerHTML = found ? dealPage(found, valid) : missingPage();
  } else {
    const state = readState();
    document.title = `FRIDAY VAULT — ${valid.length} Black Friday deals, checked 27 Nov 2026`;
    syncControls(state);
    renderList(state);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function pushState(state) {
  history.replaceState(null, '', stateToHash(state));
}

searchInput.addEventListener('input', () => {
  const state = { ...readState(), q: searchInput.value };
  pushState(state);
  renderList(state);
});
storeSelect.addEventListener('change', () => {
  const state = { ...readState(), store: storeSelect.value };
  pushState(state);
  renderList(state);
});
sortSelect.addEventListener('change', () => {
  const state = { ...readState(), sort: sortSelect.value };
  pushState(state);
  renderList(state);
});
catChips.addEventListener('click', (ev) => {
  const b = ev.target.closest('button[data-cat]');
  if (!b) return;
  const state = { ...readState(), cat: b.dataset.cat };
  pushState(state);
  syncControls(state);
  renderList(state);
});
minChips.addEventListener('click', (ev) => {
  const b = ev.target.closest('button[data-min]');
  if (!b) return;
  const state = { ...readState(), min: Number(b.dataset.min) };
  pushState(state);
  syncControls(state);
  renderList(state);
});
app.addEventListener('click', (ev) => {
  if (ev.target.id === 'clear-filters') {
    history.replaceState(null, '', '#/');
    syncControls({ ...DEFAULT_STATE });
    renderList({ ...DEFAULT_STATE });
  }
});

buildControls();
document.querySelector('h1').textContent = `${valid.length} Black Friday deals, checked 27 Nov 2026`;
window.addEventListener('hashchange', render);
render();
