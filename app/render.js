// HTML builders for the deal finder. Every value is escaped before it reaches
// the page. Render assumes validated deals (both prices present); invalid
// rows are dropped upstream by isValidDeal in app.js.

import { discountPct, savings, usd, verdictFor } from './verdict.js';

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function day(iso) {
  const t = new Date(iso);
  if (Number.isNaN(t.getTime())) return 'date unknown';
  const dd = String(t.getUTCDate()).padStart(2, '0');
  const hh = String(t.getUTCHours()).padStart(2, '0');
  const mm = String(t.getUTCMinutes()).padStart(2, '0');
  return `${dd} ${MONTHS[t.getUTCMonth()]} ${t.getUTCFullYear()}, ${hh}:${mm} UTC`;
}

// Short form for the one-line check note on a card: the year lives in the
// page header, so the card shows the day and time only.
export function dayShort(iso) {
  const t = new Date(iso);
  if (Number.isNaN(t.getTime())) return 'date unknown';
  const dd = String(t.getUTCDate()).padStart(2, '0');
  const hh = String(t.getUTCHours()).padStart(2, '0');
  const mm = String(t.getUTCMinutes()).padStart(2, '0');
  return `${dd} ${MONTHS[t.getUTCMonth()]}, ${hh}:${mm} UTC`;
}

// Original category glyphs, drawn as inline SVG (no images, no network).
const GLYPHS = {
  Audio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',
  TVs: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 21h6M12 17v4" stroke="currentColor" stroke-width="2"/></svg>',
  Computing: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M1 20h22" stroke="currentColor" stroke-width="2"/></svg>',
  'Smart Home': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-3.5 10.9c.8.6 1.5 1.3 1.5 2.1h4c0-.8.7-1.5 1.5-2.1A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 19h6M10 22h4" stroke="currentColor" stroke-width="2"/></svg>',
  Kitchen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16v2a8 8 0 0 1-16 0V9z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 9V5M12 9V4M16 9V5" stroke="currentColor" stroke-width="2"/></svg>',
  'Toys & Games': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9" width="8" height="8" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="9" width="8" height="8" fill="none" stroke="currentColor" stroke-width="2"/><rect x="8" y="4" width="8" height="8" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
};

export function glyphFor(cat) {
  return GLYPHS[cat] || GLYPHS['Toys & Games'];
}

function chip(deal) {
  const v = verdictFor(deal);
  if (!v) return '';
  const cls = v === 'NEW LOW' ? 'chip newlow' : v === 'STRONG' ? 'chip strong' : v === 'GOOD' ? 'chip good' : 'chip routine';
  return `<span class="${cls}">${v}</span>`;
}

export function dealCard(deal, siblings = []) {
  const pct = discountPct(deal);
  const others = (siblings || []).filter((s) => s.id !== deal.id);
  const also = others.length > 0
    ? `<p class="also">Same product also at ${others.map((s) => `${escapeHtml(s.store)} ${usd(s.price)}`).join(' · ')}</p>`
    : '';
  return `<article class="deal">
  <div class="glyph" aria-hidden="true">${glyphFor(deal.cat)}</div>
  <div class="body">
    <h3><a href="#/deal/${encodeURIComponent(deal.id)}">${escapeHtml(deal.title)}</a></h3>
    <p class="store">${escapeHtml(deal.store)} · ${escapeHtml(deal.cat)}</p>
    <p class="prices"><span class="sale">${usd(deal.price)}</span> <s>${usd(deal.was)}</s> <span class="pct">${pct}% off</span></p>
    <p class="meta">${chip(deal)} <span class="save">save ${usd(savings(deal))}</span></p>
    <p class="checked">Checked ${dayShort(deal.checked)} · ${escapeHtml(deal.source)}</p>
    ${also}
    <p class="buy"><a href="${escapeHtml(deal.url)}" rel="noopener" target="_blank">View at ${escapeHtml(deal.store)} &rarr;</a></p>
  </div>
</article>`;
}

export function bestStrip(deals) {
  if (!deals || deals.length === 0) return '';
  const top = deals.slice().sort((a, b) => discountPct(b) - discountPct(a)).slice(0, 3);
  const parts = top.map((d) => `${escapeHtml(d.title)} — ${discountPct(d)}% off`);
  return `<p class="strip"><strong>BEST TODAY</strong> ${parts.join(' · ')}</p>`;
}

export function listPage(deals, state) {
  const stores = new Set(deals.map((d) => d.store)).size;
  const top = deals.length > 0 ? Math.max(...deals.map((d) => discountPct(d))) : 0;
  const count = `<p class="count">${deals.length} deal${deals.length === 1 ? '' : 's'} · ${stores} store${stores === 1 ? '' : 's'} · up to ${top}% off</p>`;
  if (deals.length === 0) return count + emptyState();
  const groups = {};
  for (const d of deals) if (d.group) (groups[d.group] = groups[d.group] || []).push(d);
  const cards = deals.map((d) => dealCard(d, d.group ? groups[d.group] : [])).join('\n');
  return bestStrip(deals) + count + `<div class="grid">${cards}</div>`;
}

export function emptyState() {
  return `<div class="empty"><h2>No deals match</h2><p>Try a different search or loosen the filters.</p><p><button type="button" id="clear-filters">Clear all filters</button></p></div>`;
}

export function dealPage(deal, allDeals) {
  const pct = discountPct(deal);
  const siblings = (allDeals || []).filter((d) => d.group && d.group === deal.group && d.id !== deal.id);
  const compare = siblings.length > 0
    ? `<section class="compare"><h2>Same product at another store</h2><ul>${siblings.map((s) => `<li><a href="#/deal/${encodeURIComponent(s.id)}">${escapeHtml(s.store)}</a> — ${usd(s.price)} <s>${usd(s.was)}</s> (${discountPct(s)}% off)</li>`).join('')}</ul></section>`
    : '';
  const evidence = deal.evidence
    ? `<p class="evidence">${escapeHtml(deal.evidence)}</p>`
    : `<p class="evidence">${pct}% off the usual price of ${usd(deal.was)}.</p>`;
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<h1>${escapeHtml(deal.title)}</h1>
<p class="store">${escapeHtml(deal.store)} · ${escapeHtml(deal.cat)}</p>
<p class="bigprices"><span class="sale">${usd(deal.price)}</span> <s>${usd(deal.was)}</s> <span class="pct">${pct}% off</span></p>
<p class="meta">${chip(deal)} <span class="save">save ${usd(savings(deal))}</span></p>
${evidence}
<dl>
  <dt>Checked</dt><dd>${day(deal.checked)}</dd>
  <dt>Read in</dt><dd>${escapeHtml(deal.source)}</dd>
</dl>
<p class="buy big"><a href="${escapeHtml(deal.url)}" rel="noopener" target="_blank">Find it at ${escapeHtml(deal.store)} &rarr;</a></p>
${compare}`;
}

export function missingPage() {
  return `<h1>Not found</h1><p>There is no deal at this address.</p><p><a href="#/">See all deals</a></p>`;
}
