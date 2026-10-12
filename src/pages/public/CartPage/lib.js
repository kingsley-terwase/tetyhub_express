// @ts-nocheck
import { CURRENCY } from "./data";

export const money = (n) =>
  `${CURRENCY}${Number(n || 0).toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------
// Normalization layer, matched to the real GET /cart/items payload:
// result -> { cart_id, user_id, items[], total: "2500.00", item_count: "1" }
// items[] -> { id, product_id, variant_id, product_name, thumbnail,
//              price, quantity, subtotal }
// (`stock` and `free_shipping` only appear on other endpoints, so they fall
// back to safe defaults here.) Numbers can arrive as strings, so everything
// goes through Number().
// ---------------------------------------------------------------------------
function normalizeItem(raw) {
  return {
    id: raw.id ?? raw.cart_item_id ?? raw._id,
    productId: raw.product_id ?? raw.productId,
    variantId: raw.variant_id ?? raw.variantId ?? null,
    sellerId: raw.seller_id ?? raw.seller?.id ?? raw.vendor?.id ?? raw.vendor_id ?? "unknown",
    sellerName: raw.seller_name ?? raw.seller?.name ?? raw.vendor?.name ?? "Seller",
    sellerVerified:
      raw.seller_verified ?? raw.seller?.verified ?? raw.vendor?.verified ?? false,
    title: raw.product_name ?? raw.title ?? raw.name ?? "Item",
    variant: raw.variant_label ?? raw.variant_name ?? raw.option_label ?? "",
    image: raw.thumbnail ?? raw.image ?? raw.photo ?? "",
    price: Number(raw.price ?? raw.unit_price ?? raw.sale_price ?? 0),
    originalPrice:
      raw.original_price != null || raw.compare_at_price != null
        ? Number(raw.original_price ?? raw.compare_at_price)
        : null,
    qty: Number(raw.quantity ?? raw.qty ?? 1),
    stock: Number(raw.stock ?? raw.available_stock ?? raw.max_quantity ?? 99),
    freeShipping: Boolean(raw.free_shipping),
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
  // /cart/items has no shipping info; null means "not known yet".
  const shippingFee = cart.shipping_fee != null ? Number(cart.shipping_fee) : null;
  const total = Number(cart.total ?? subtotal - discount + (shippingFee ?? 0));
  return { items, subtotal, discount, shippingFee, total };
}
