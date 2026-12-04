// @ts-nocheck
import { call, fetchResult } from "./http";

/**
 * Checkout shipping (ShipBubble quotes).
 *   POST /cart/shipping-rates   (JSON address; `category_id` optional) → { packages:[{ vendor_id, options, default_quote_id }] }
 *   One call prices every seller's package in the cart.
 *   GET  /cart/preview-checkout?shipping_quote_ids=a,b   → totals with the chosen couriers
 *   GET  /vendor/shipping-categories                      → package categories for product forms
 */
/** Same list GET /vendor/shipping-categories returns — used when a buyer (not a vendor) can't call that endpoint. */
export const FALLBACK_SHIPPING_CATEGORIES = [
  { category_id: 20754594, category: "Light weight items" },
  { category_id: 74794423, category: "Fashion wears" },
  { category_id: 77179563, category: "Electronics and gadgets" },
  { category_id: 99652979, category: "Health and beauty" },
  { category_id: 2178251, category: "Groceries" },
  { category_id: 24032950, category: "Dry food and supplements" },
  { category_id: 98190590, category: "Hot food" },
  { category_id: 25590994, category: "Furniture and fittings" },
  { category_id: 57487393, category: "Medical supplies" },
  { category_id: 67008831, category: "Machinery" },
  { category_id: 67658572, category: "Sensitive items (ATM cards, documents)" },
];
/** Used when a product has no ShipBubble category of its own. */
export const DEFAULT_SHIPPING_CATEGORY = 20754594;

/**
 * ShipBubble quote ids expire within seconds. We never trust one that is older than this:
 * the delivery step re-requests rates on this interval while the buyer is choosing a courier,
 * and again right before the order is placed. Tune it to whatever the backend actually allows.
 */
export const SHIPPING_QUOTE_TTL_MS = 15000;

export const shippingApi = {
  /** POST /cart/shipping-rates/:vendorId — prices ONE seller's package(s). Preferred. */
  ratesForVendor: (vendorId, address) => call("post", `/cart/shipping-rates/${vendorId}`, { body: address }).then((r) => ({ ...r.result, vendor_id: r.result?.vendor_id ?? vendorId })),
  /** POST /cart/shipping-rates — prices every seller at once (fallback when vendor ids are unknown). */
  rates: (address) => call("post", "/cart/shipping-rates", { body: address }).then((r) => r.result),
  preview: (quoteIds = []) => fetchResult("/cart/preview-checkout", quoteIds.length ? { shipping_quote_ids: quoteIds.join(",") } : undefined),
  categories: () => fetchResult("/vendor/shipping-categories"),
};
