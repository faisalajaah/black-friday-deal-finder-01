// Filtering, searching and sorting for Friday Finds.
// Pure functions over the deal list: no DOM here, so the rules are easy to test
// and the view layer stays dumb. Discounts are always computed from the two
// prices, never stored, so a card can never show a % that disagrees with them.

export function discountPercent(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savingsAmount(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function discountBand(pct) {
  if (pct >= 50) return "50plus";
  if (pct >= 40) return "40plus";
  if (pct >= 30) return "30plus";
  if (pct >= 20) return "20plus";
  return "under20";
}

export function matchesQuery(deal, query) {
  const q = query.trim().toLowerCase();
  if (q === "") return true;
  const haystack = `${deal.name} ${deal.store} ${deal.category} ${deal.verdict} ${deal.source}`.toLowerCase();
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export function applyFilters(deals, state) {
  return deals.filter((deal) => {
    if (!matchesQuery(deal, state.query)) return false;
    if (state.category !== "all" && deal.category !== state.category) return false;
    if (state.store !== "all" && deal.store !== state.store) return false;
    if (state.verdict !== "all" && deal.verdict !== state.verdict) return false;
    if (state.band !== "all" && discountBand(discountPercent(deal)) !== state.band) return false;
    return true;
  });
}

const SORTERS = {
  discount: (a, b) => discountPercent(b) - discountPercent(a) || a.sale - b.sale,
  savings: (a, b) => savingsAmount(b) - savingsAmount(a),
  priceLow: (a, b) => a.sale - b.sale,
  priceHigh: (a, b) => b.sale - a.sale,
  verdict: (a, b) => verdictRank(a.verdict) - verdictRank(b.verdict) || discountPercent(b) - discountPercent(a),
  name: (a, b) => a.name.localeCompare(b.name),
  // "Best of the board": the strongest verdict first, then the most dollars saved.
  best: (a, b) => verdictRank(a.verdict) - verdictRank(b.verdict) || savingsAmount(b) - savingsAmount(a),
};

export function verdictRank(verdict) {
  return { "NEW LOW": 0, "STRONG DEAL": 1, "ROUTINE SALE": 2, INFLATED: 3 }[verdict] ?? 4;
}

export function sortDeals(deals, sortKey) {
  const sorter = SORTERS[sortKey] || SORTERS.discount;
  return [...deals].sort(sorter);
}

export function filterAndSort(deals, state) {
  return sortDeals(applyFilters(deals, state), state.sort);
}

export function bestDealsFirst(deals, count) {
  return sortDeals(deals, "best").slice(0, count);
}
