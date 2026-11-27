// Wiring for the deal finder: controls, hash routes and rendering.
// Routes: #/ is the deal list, #/deal/<id> is one deal's page.

import { DEALS, CATEGORIES, STORES, CHECKED_ON } from "./data.js";
import { applyFilters, countByVerdict, maxDiscount } from "./filters.js";
import { listView, detailView } from "./views.js";

const root = document.getElementById("app");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("min-discount");
const sortSelect = document.getElementById("sort");

const state = { query: "", category: "All", store: "All", minDiscount: 0, sort: "discount" };

function fillSelect(select, options) {
  for (const option of options) {
    const el = document.createElement("option");
    el.value = option;
    el.textContent = option;
    select.appendChild(el);
  }
}
fillSelect(categorySelect, ["All", ...CATEGORIES]);
fillSelect(storeSelect, ["All", ...STORES]);

function readState() {
  state.query = searchInput.value;
  state.category = categorySelect.value;
  state.store = storeSelect.value;
  state.minDiscount = parseInt(discountSelect.value, 10) || 0;
  state.sort = sortSelect.value;
}

function renderStats() {
  const verdicts = countByVerdict(DEALS);
  document.getElementById("stat-deals").textContent = String(DEALS.length);
  document.getElementById("stat-stores").textContent = String(STORES.length);
  document.getElementById("stat-max").textContent = maxDiscount(DEALS) + "%";
  document.getElementById("stat-newlow").textContent = String(verdicts["new-low"]);
  document.getElementById("stat-checked").textContent = CHECKED_ON;
}

function render() {
  readState();
  const hash = window.location.hash || "#/";
  const match = hash.match(/^#\/deal\/([a-z0-9-]+)$/);
  if (match) {
    const deal = DEALS.find((d) => d.id === match[1]);
    if (deal) {
      const related = DEALS.filter((d) => d.category === deal.category && d.id !== deal.id)
        .sort((a, b) => b.sale - a.sale)
        .slice(0, 3);
      root.innerHTML = detailView(deal, related);
      document.getElementById("controls").hidden = true;
      window.scrollTo(0, 0);
      return;
    }
  }
  document.getElementById("controls").hidden = false;
  root.innerHTML = listView(applyFilters(DEALS, state), DEALS.length, state);
}

for (const el of [searchInput, categorySelect, storeSelect, discountSelect, sortSelect]) {
  el.addEventListener("input", render);
  el.addEventListener("change", render);
}
document.getElementById("clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  categorySelect.value = "All";
  storeSelect.value = "All";
  discountSelect.value = "0";
  sortSelect.value = "discount";
  window.location.hash = "#/";
  render();
});
window.addEventListener("hashchange", render);

renderStats();
render();
