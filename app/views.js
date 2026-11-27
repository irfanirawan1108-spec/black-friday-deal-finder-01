// Rendering for the deal finder: the deal card, the list page and the
// single-deal page. All markup is built from the deals in data.js —
// nothing is fetched from the network at run time.

import { CHECKED_ON, CHECKED_NOTE } from "./data.js";
import { discountPct, savedAmount, money, verdictLabel, verdictClass } from "./filters.js";

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function categoryInitial(category) {
  return category.slice(0, 2).toUpperCase();
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  return `
<article class="card" data-id="${esc(deal.id)}">
  <a class="card-link" href="#/deal/${esc(deal.id)}" aria-label="${esc(deal.name)} — details">
    <div class="card-top">
      <span class="tile tile-${esc(deal.category.toLowerCase())}" aria-hidden="true">${esc(categoryInitial(deal.category))}</span>
      <span class="card-cat">${esc(deal.category)}</span>
      <span class="pill ${verdictClass(deal.verdict)}">${verdictLabel(deal.verdict)}</span>
    </div>
    <h3 class="card-name">${esc(deal.name)}</h3>
    <p class="card-blurb">${esc(deal.blurb)}</p>
    <div class="card-price-row">
      <span class="sale">${money(deal.sale)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">−${pct}%</span>
    </div>
    <p class="card-save">You save ${money(saved)} at ${esc(deal.store)}</p>
    <p class="card-evidence">${esc(deal.evidence)}</p>
    <p class="card-checked">Checked ${esc(CHECKED_ON)} · Source: ${esc(deal.source)}</p>
  </a>
  <a class="card-cta" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a>
</article>`;
}

export function listView(deals, total, state) {
  const cards = deals.map(dealCard).join("\n");
  const empty = deals.length === 0
    ? `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`
    : "";
  return `
<section class="results-bar">
  <p><strong>${deals.length}</strong> of ${total} deals
    ${state.category && state.category !== "All" ? " in <strong>" + esc(state.category) + "</strong>" : ""}
    ${state.store && state.store !== "All" ? " at <strong>" + esc(state.store) + "</strong>" : ""}
    ${state.minDiscount ? " at <strong>" + state.minDiscount + "% off or more</strong>" : ""}
    ${state.query ? " matching “<strong>" + esc(state.query) + "</strong>”" : ""}</p>
</section>
<section class="grid" id="deal-grid">
${cards}
${empty}
</section>
<p class="fineprint">${esc(CHECKED_NOTE)}</p>`;
}

export function detailView(deal, related) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  const relatedBlock = related && related.length
    ? `
  <h3>More ${esc(deal.category.toLowerCase())} deals</h3>
  <section class="grid grid-related">
${related.map(dealCard).join("\n")}
  </section>`
    : "";
  return `
<section class="detail">
  <p><a class="back" href="#/">← Back to all deals</a></p>
  <div class="detail-head">
    <span class="tile tile-${esc(deal.category.toLowerCase())} tile-big" aria-hidden="true">${esc(categoryInitial(deal.category))}</span>
    <div>
      <p class="card-cat">${esc(deal.category)} · ${esc(deal.store)}</p>
      <h2>${esc(deal.name)}</h2>
      <p class="card-blurb">${esc(deal.blurb)}</p>
    </div>
    <span class="pill ${verdictClass(deal.verdict)} pill-big">${verdictLabel(deal.verdict)}</span>
  </div>
  <div class="detail-prices">
    <div><span class="detail-label">Sale price</span><span class="sale sale-big">${money(deal.sale)}</span></div>
    <div><span class="detail-label">Usual price</span><span class="was was-big">${money(deal.was)}</span></div>
    <div><span class="detail-label">Discount</span><span class="off off-big">−${pct}%</span></div>
    <div><span class="detail-label">You save</span><span class="save-big">${money(saved)}</span></div>
  </div>
  <h3>Is it really a deal?</h3>
  <p>${esc(deal.evidence)}</p>
  <p class="card-checked">Price checked ${esc(CHECKED_ON)} at ${esc(deal.store)}.
    Reported by <a href="${esc(deal.sourceUrl)}" target="_blank" rel="noopener">${esc(deal.source)}</a>.
    Prices change fast — confirm at the store before you pay.</p>
  <p><a class="card-cta cta-big" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a></p>
${relatedBlock}
</section>`;
}
