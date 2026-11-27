// Filtering and sorting for the deal finder. Pure functions over the deals
// in data.js, so the list view and the detail view share one rule.

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.was) * 100);
}

export function savedAmount(deal) {
  return +(deal.was - deal.sale).toFixed(2);
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function verdictLabel(verdict) {
  if (verdict === "new-low") return "NEW LOW";
  if (verdict === "strong") return "STRONG DEAL";
  return "ROUTINE SALE";
}

export function verdictClass(verdict) {
  if (verdict === "new-low") return "verdict-new-low";
  if (verdict === "strong") return "verdict-strong";
  return "verdict-routine";
}

// state: { query, category, store, minDiscount, sort }
export function applyFilters(deals, state) {
  const q = (state.query || "").trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.category && state.category !== "All" && d.category !== state.category) return false;
    if (state.store && state.store !== "All" && d.store !== state.store) return false;
    if (state.minDiscount && discountPct(d) < state.minDiscount) return false;
    if (q) {
      const hay = (d.name + " " + d.store + " " + d.category + " " + d.blurb).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const sort = state.sort || "discount";
  if (sort === "discount") out.sort((a, b) => discountPct(b) - discountPct(a) || savedAmount(b) - savedAmount(a));
  else if (sort === "saved") out.sort((a, b) => savedAmount(b) - savedAmount(a));
  else if (sort === "price-asc") out.sort((a, b) => a.sale - b.sale);
  else if (sort === "price-desc") out.sort((a, b) => b.sale - a.sale);
  else if (sort === "name") out.sort((a, b) => a.name.localeCompare(b.name));
  return out;
}

export function countByVerdict(deals) {
  const counts = { "new-low": 0, strong: 0, routine: 0 };
  for (const d of deals) counts[d.verdict] = (counts[d.verdict] || 0) + 1;
  return counts;
}

export function maxDiscount(deals) {
  return deals.reduce((m, d) => Math.max(m, discountPct(d)), 0);
}
