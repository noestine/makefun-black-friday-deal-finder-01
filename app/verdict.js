// Deal math and the "is it really a deal" signal. Pure functions, no DOM.
// A deal is valid only when both prices exist, the sale price is below the
// usual price, and the discount is at least 10%.

export function discountPct(deal) {
  const price = Number(deal.price);
  const was = Number(deal.was);
  if (!Number.isFinite(price) || !Number.isFinite(was) || was <= 0) return 0;
  if (price >= was) return 0;
  return Math.round((1 - price / was) * 100);
}

export function savings(deal) {
  const price = Number(deal.price);
  const was = Number(deal.was);
  if (!Number.isFinite(price) || !Number.isFinite(was)) return 0;
  return Math.round((was - price) * 100) / 100;
}

export function usd(n) {
  const v = Number(n);
  if (!Number.isFinite(v)) return '$0';
  return '$' + v.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 });
}

// The verdict chip. NEW LOW only when the deal carries price-history evidence
// (deal.low === true) AND the discount is at least 40%. Without evidence a
// deep cut is STRONG, never NEW LOW.
export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (pct < 10) return null;
  if (pct >= 40 && deal.low === true) return 'NEW LOW';
  if (pct >= 40) return 'STRONG';
  if (pct >= 25) return 'GOOD';
  return 'ROUTINE';
}

export function isValidDeal(deal) {
  if (!deal || typeof deal !== 'object') return false;
  if (typeof deal.price !== 'number' || typeof deal.was !== 'number') return false;
  if (!Number.isFinite(deal.price) || !Number.isFinite(deal.was)) return false;
  if (deal.price <= 0 || deal.was <= 0) return false;
  return discountPct(deal) >= 10;
}
