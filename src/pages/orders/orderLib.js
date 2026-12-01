// @ts-nocheck
/** Helpers for the order shapes returned by /orders, /vendor/orders and /admin/orders. */

export const ORDER_STATUS_FILTERS = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "processing", label: "Processing" },
  { id: "awaiting_shipment", label: "Awaiting shipment" },
  { id: "shipped", label: "Shipped" },
  { id: "delivered", label: "Delivered" },
  { id: "cancelled", label: "Cancelled" },
];

export const orderCode = (o) => o?.order_number ?? (o?.id ? `#${o.id}` : "—");
export const currencyOf = (o) => o?.currency ?? o?.currency_code ?? "NGN";

/** Flat item list whether the API nests items under vendor_fulfillments or not. */
export const orderItems = (o) => (o?.items?.length ? o.items : (o?.vendor_fulfillments ?? []).flatMap((f) => f.items ?? []));

export function itemsSummary(o) {
  const items = orderItems(o);
  if (!items.length) return "—";
  return items[0].product_name + (items.length > 1 ? ` +${items.length - 1} more` : "");
}

/** Returns are only offered once an order has arrived. */
export const canReturn = (o) => /^(delivered|completed)$/.test(String(o?.status ?? "").toLowerCase());
export const canReview = canReturn;

export const RETURN_REASONS = [
  { value: "change_of_mind", label: "Changed my mind" },
  { value: "damaged", label: "Arrived damaged" },
  { value: "defective", label: "Doesn't work properly" },
  { value: "wrong_item", label: "Received the wrong item" },
  { value: "not_as_described", label: "Not as described" },
];

export const ITEM_CONDITIONS = [
  { value: "good", label: "Good — unused" },
  { value: "used", label: "Used" },
  { value: "damaged", label: "Damaged" },
];

export const RETURN_TYPES = [
  { value: "refund", label: "Refund" },
  { value: "replacement", label: "Replacement" },
];

/** Maps any API order status to a step in the progress bar (-1 = cancelled/failed). */
export function stageOf(status) {
  const s = String(status ?? "").toLowerCase();
  if (/cancel|fail|declin|expired/.test(s)) return -1;
  if (/deliver|complete/.test(s)) return 3;
  if (/ship|transit|out_for/.test(s)) return 2;
  if (/process|await|paid|confirm/.test(s)) return 1;
  return 0;
}

