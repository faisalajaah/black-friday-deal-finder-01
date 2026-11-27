// HTML rendering for Friday Finds: deal cards, the grid, and the deal detail page.
// Everything is built from the deal data with values escaped first, so a deal
// name can never break the page. No network loads happen here — the only
// off-site address is the store link inside an <a href>.

import { CHECKED_LABEL, CHECKED_SHORT } from "./data.js";
import { discountPercent, savingsAmount } from "./filters.js";

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
}

export function money(amount) {
  return "$" + Number(amount).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, "");
}

function verdictClass(verdict) {
  return verdict.toLowerCase().replace(/ /g, "-");
}

export function dealCard(deal) {
  const pct = discountPercent(deal);
  return `<article class="card">
  <div class="card-top">
    <span class="store">${escapeHtml(deal.store)}</span>
    <span class="verdict verdict-${verdictClass(deal.verdict)}">${escapeHtml(deal.verdict)}</span>
  </div>
  <h3><a href="#/deal/${encodeURIComponent(deal.id)}">${escapeHtml(deal.name)}</a></h3>
  <p class="category">${escapeHtml(deal.category)}</p>
  <p class="prices"><span class="sale">${money(deal.sale)}</span>
    <s class="usual">${money(deal.usual)}</s>
    <span class="off">${pct}% off</span></p>
  <p class="save">You save ${money(savingsAmount(deal))}</p>
  <p class="checked">Checked ${escapeHtml(CHECKED_SHORT)}</p>
  <p class="actions"><a class="store-link" href="${escapeHtml(deal.link)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a></p>
</article>`;
}

export function dealGrid(deals) {
  if (deals.length === 0) {
    return `<p class="empty">No deals match those filters. Clear the search or widen a filter to see the full board again.</p>`;
  }
  return `<div class="grid">${deals.map(dealCard).join("")}</div>`;
}

export function dealDetail(deal) {
  const pct = discountPercent(deal);
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top">
    <span class="store">${escapeHtml(deal.store)}</span>
    <span class="verdict verdict-${verdictClass(deal.verdict)}">${escapeHtml(deal.verdict)}</span>
  </div>
  <h2>${escapeHtml(deal.name)}</h2>
  <p class="category">${escapeHtml(deal.category)} &middot; ${escapeHtml(deal.store)}</p>
  <p class="prices big"><span class="sale">${money(deal.sale)}</span>
    <s class="usual">${money(deal.usual)}</s>
    <span class="off">${pct}% off</span></p>
  <p class="save">You save ${money(savingsAmount(deal))} off the usual price of ${money(deal.usual)}.</p>
  <h3>Is it really a deal?</h3>
  <p class="why">${escapeHtml(deal.why)}</p>
  <dl class="facts">
    <dt>Store</dt><dd>${escapeHtml(deal.store)}</dd>
    <dt>Sale price</dt><dd>${money(deal.sale)}</dd>
    <dt>Usual price</dt><dd>${money(deal.usual)}</dd>
    <dt>Discount</dt><dd>${pct}% off (computed from the two prices)</dd>
    <dt>Price checked</dt><dd>${escapeHtml(CHECKED_LABEL)}</dd>
    <dt>Price read in</dt><dd>${escapeHtml(deal.source)}</dd>
  </dl>
  <p class="actions"><a class="store-link big" href="${escapeHtml(deal.link)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a></p>
  <p class="note">Prices move during Black Friday — the store page is the final word at checkout.</p>
</article>`;
}

export function notFound() {
  return `<h2>Deal not found</h2>
<p>There is no deal at that address. <a href="#/">See all deals</a>.</p>`;
}

export function summaryLine(shown, total) {
  return shown === total
    ? `Showing all ${total} verified deals`
    : `Showing ${shown} of ${total} deals`;
}
