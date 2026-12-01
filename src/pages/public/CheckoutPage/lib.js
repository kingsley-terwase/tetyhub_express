// @ts-nocheck
import { CURRENCY } from "./data";

export const money = (n) => `${CURRENCY}${Number(n || 0).toLocaleString("en-NG")}`;

export function makeIdempotencyKey() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `checkout-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

// ---------------------------------------------------------------------------
// Same normalization shape as CartPage.jsx, so both pages agree on what a
// cart item looks like regardless of whether the data came from
// /cart/preview-checkout or the /cart/items fallback.
// ---------------------------------------------------------------------------
function normalizeItem(raw) {
  return {
    id: raw.id,
    title: raw.product_name ?? raw.title ?? "Item",
    image: raw.thumbnail ?? raw.image ?? "",
    price: Number(raw.price ?? 0),
    qty: Number(raw.quantity ?? raw.qty ?? 1),
    sellerName: raw.seller_name ?? raw.seller?.name ?? null,
    vendorId: raw.vendor_id ?? null,
  };
}

export function normalizeCart(cart) {
  if (!cart) {
    return { items: [], subtotal: 0, discount: 0, shippingFee: null, total: 0 };
  }
  const items = (cart.items ?? []).map(normalizeItem);
  const itemsSum = items.reduce((s, it) => s + it.price * it.qty, 0);
  const subtotal = Number(cart.subtotal ?? itemsSum);
  const discount = Number(cart.discount ?? 0);
  // /cart/items (the fallback) has no shipping info; null = "not known yet".
  const shippingFee = cart.shipping_fee != null ? Number(cart.shipping_fee) : null;
  const total = Number(cart.total ?? subtotal - discount + (shippingFee ?? 0));
  return { items, subtotal, discount, shippingFee, total };
}
