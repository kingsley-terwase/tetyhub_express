/** Price of a booking: sum of placement day-rates × days, minus a length discount, plus VAT. */
export function quote({ placementIds = [], days = 7, placements = [], settings }) {
  const lines = placementIds
    .map((id) => placements.find((p) => p.id === id))
    .filter(Boolean)
    .map((p) => ({ id: p.id, name: p.name, perDay: p.pricePerDay, amount: p.pricePerDay * days }));
  const subtotal = lines.reduce((a, l) => a + l.amount, 0);
  const tiers = [...(settings?.discounts ?? [])].sort((a, b) => b.days - a.days);
  const discountPct = tiers.find((t) => days >= t.days)?.pct ?? 0;
  const discount = Math.round((subtotal * discountPct) / 100);
  const net = subtotal - discount;
  const vat = Math.round((net * (settings?.vatPct ?? 0)) / 100);
  const reach = placementIds.reduce((a, id) => a + (placements.find((p) => p.id === id)?.reach ?? 0), 0) * days;
  return { lines, days, subtotal, discountPct, discount, net, vat, total: net + vat, reach, perDay: lines.reduce((a, l) => a + l.perDay, 0) };
}
