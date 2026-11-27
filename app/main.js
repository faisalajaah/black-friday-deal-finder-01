// Friday Finds — wiring: toolbar state, hash routes, rendering.
// Routes: #/ is the deal board (search + filters + sort), #/deal/<id> is one deal.
// window.__shotReady is false while a render is in flight and true once the
// page is on screen, so a screenshot script knows when to capture.

import { CATEGORIES, CHECKED_LABEL, DEALS, STORES } from "./data.js";
import { bestDealsFirst, filterAndSort } from "./filters.js";
import { dealDetail, dealGrid, notFound, summaryLine } from "./views.js";

const app = document.getElementById("app");
const state = { query: "", category: "all", store: "all", verdict: "all", band: "all", sort: "verdict" };

function optionList(values, current, allLabel) {
  const all = `<option value="all"${current === "all" ? " selected" : ""}>${allLabel}</option>`;
  return all + values.map((v) => `<option value="${v}"${v === current ? " selected" : ""}>${v}</option>`).join("");
}

function toolbarHTML() {
  return `<section class="toolbar" aria-label="Find a deal">
  <label class="search-label">Search
    <input id="search" type="search" placeholder="Try &quot;AirPods&quot;, &quot;Dyson&quot;, &quot;LEGO&quot;&hellip;" value="${state.query.replace(/"/g, "&quot;")}">
  </label>
  <label>Category
    <select id="category">${optionList(CATEGORIES, state.category, "All categories")}</select>
  </label>
  <label>Store
    <select id="store">${optionList(STORES, state.store, "All stores")}</select>
  </label>
  <label>Discount
    <select id="band">
      <option value="all"${state.band === "all" ? " selected" : ""}>Any discount</option>
      <option value="50plus"${state.band === "50plus" ? " selected" : ""}>50% off or more</option>
      <option value="40plus"${state.band === "40plus" ? " selected" : ""}>40% off or more</option>
      <option value="30plus"${state.band === "30plus" ? " selected" : ""}>30% off or more</option>
      <option value="20plus"${state.band === "20plus" ? " selected" : ""}>20% off or more</option>
      <option value="under20"${state.band === "under20" ? " selected" : ""}>Under 20% off</option>
    </select>
  </label>
  <label>Verdict
    <select id="verdict">
      <option value="all"${state.verdict === "all" ? " selected" : ""}>Any verdict</option>
      <option value="NEW LOW"${state.verdict === "NEW LOW" ? " selected" : ""}>New low</option>
      <option value="STRONG DEAL"${state.verdict === "STRONG DEAL" ? " selected" : ""}>Strong deal</option>
      <option value="ROUTINE SALE"${state.verdict === "ROUTINE SALE" ? " selected" : ""}>Routine sale</option>
    </select>
  </label>
  <label>Sort by
    <select id="sort">
      <option value="verdict"${state.sort === "verdict" ? " selected" : ""}>Best verdict first</option>
      <option value="discount"${state.sort === "discount" ? " selected" : ""}>Biggest discount</option>
      <option value="savings"${state.sort === "savings" ? " selected" : ""}>Biggest saving ($)</option>
      <option value="priceLow"${state.sort === "priceLow" ? " selected" : ""}>Lowest price</option>
      <option value="priceHigh"${state.sort === "priceHigh" ? " selected" : ""}>Highest price</option>
      <option value="name"${state.sort === "name" ? " selected" : ""}>Name A&ndash;Z</option>
    </select>
  </label>
</section>`;
}

function boardHTML() {
  const shown = filterAndSort(DEALS, state);
  const best = bestDealsFirst(DEALS, 3);
  const shorten = (name) => {
    if (name.length <= 42) return name;
    return name.slice(0, 42).replace(/ [^ ]*$/, "") + "…";
  };
  const bestNames = best.map((d) => shorten(d.name)).join(" · ");
  return `<section class="intro">
  <h1>Real Black Friday deals, checked today.</h1>
  <p>${DEALS.length} deals at 5 stores — every price read live on Black Friday, 27 Nov 2026, with sale price, usual price, discount and source.</p>
  <p class="best-picks"><strong>Best of the board:</strong> ${bestNames}</p>
</section>
${toolbarHTML()}
<p class="count" id="count">${summaryLine(shown.length, DEALS.length)}</p>
${dealGrid(shown)}
<p class="checked-line">${CHECKED_LABEL}. Prices can change during the sale — the store page is the final word.</p>`;
}

function renderBoard() {
  window.__shotReady = false;
  document.title = "Friday Finds — Black Friday deal finder";
  app.innerHTML = boardHTML();
  const search = document.getElementById("search");
  const refresh = () => {
    const shown = filterAndSort(DEALS, state);
    document.getElementById("count").textContent = summaryLine(shown.length, DEALS.length);
    app.querySelector(".grid, .empty")?.remove();
    document.getElementById("count").insertAdjacentHTML("afterend", dealGrid(shown));
  };
  search.addEventListener("input", () => { state.query = search.value; refresh(); });
  for (const [id, key] of [["category", "category"], ["store", "store"], ["band", "band"], ["verdict", "verdict"], ["sort", "sort"]]) {
    document.getElementById(id).addEventListener("change", (event) => { state[key] = event.target.value; refresh(); });
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function renderBest() {
  window.__shotReady = false;
  document.title = "Best deals first | Friday Finds";
  const best = bestDealsFirst(DEALS, 12);
  app.innerHTML = `<p class="back"><a href="#/">&larr; All deals</a></p>
<section class="intro">
  <h1>The 12 best deals on the board.</h1>
  <p>Ranked by verdict first, then by dollars saved — new lows and the deepest genuine cuts, nothing routine.</p>
</section>
<p class="count">${summaryLine(best.length, DEALS.length)} — best first</p>
${dealGrid(best)}
<p class="checked-line">${CHECKED_LABEL}. Prices can change during the sale — the store page is the final word.</p>`;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function render() {
  if (location.hash === "#/best") {
    renderBest();
    return;
  }
  const match = location.hash.match(/^#\/deal\/([^/?#]+)/);
  if (match) {
    window.__shotReady = false;
    const found = DEALS.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.name : "Not found"} | Friday Finds`;
    app.innerHTML = found ? dealDetail(found) : notFound();
    window.scrollTo(0, 0);
    window.__shotReady = true;
    return;
  }
  renderBoard();
}

window.addEventListener("hashchange", render);
render();
