// @ts-nocheck
import { call, fetchResult } from "./http";

/**
 * Checkout shipping (ShipBubble quotes).
 *   POST /cart/shipping-rates/:vendorId   (JSON address) → { vendor_id, packages:[{ options, default_quote_id }] }
 *   GET  /cart/preview-checkout?shipping_quote_ids=a,b   → totals with the chosen couriers
 *   GET  /vendor/shipping-categories                      → package categories for product forms
 */
export const shippingApi = {
  rates: (vendorId, address) => call("post", `/cart/shipping-rates/${vendorId}`, { body: address }).then((r) => r.result),
  preview: (quoteIds = []) => fetchResult("/cart/preview-checkout", quoteIds.length ? { shipping_quote_ids: quoteIds.join(",") } : undefined),
  categories: () => fetchResult("/vendor/shipping-categories"),
};
