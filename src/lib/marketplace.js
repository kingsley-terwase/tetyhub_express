/**
 * Normalises raw API products into one shape every card/rail understands.
 * Field names follow GET /products (price & compare_at_price arrive as strings,
 * discount is precomputed server-side, images live in thumbnail / images[].url).
 */
export function normalizeProduct(p = {}) {
  const price = Number(p.price) || 0;
  const original = p.compare_at_price ? Number(p.compare_at_price) : null;
  const discount =
    p.discount ?? (original && original > price ? Math.round(100 - (price / original) * 100) : null);
  return {
    id: p.id,
    name: p.name ?? p.title ?? "Untitled product",
    price,
    original: original && original > price ? original : null,
    discount: discount > 0 ? discount : null,
    image: p.thumbnail || p.images?.[0]?.url || p.image || null,
    rating: p.avg_rating ? Number(p.avg_rating) : 0,
    reviews: p.review_count ?? 0,
    seller: p.store_name ?? p.vendor_name ?? p.seller_name ?? p.brand ?? null,
    vendorId: p.vendor_id ?? null,
    categoryId: p.category_id ?? null,
    categoryName: p.category_name ?? null,
    stock: p.stock ?? p.quantity ?? null,
    isMock: Boolean(p.mock),
  };
}

/** Accepts every list envelope the backend has been seen to return. */
export function extractList(result) {
  if (Array.isArray(result)) return result;
  for (const key of ["rows", "products", "data", "items", "categories", "services"]) {
    if (Array.isArray(result?.[key])) return result[key];
  }
  return [];
}

/** Next midnight — drives the flash-sale countdown. */
export function endOfToday() {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d.getTime();
}

/** Full product-detail shape (GET /product/:id). Field names follow the API; every field is optional. */
export function normalizeProductDetail(p = {}) {
  const base = normalizeProduct(p);
  const images = (p.images?.length ? [...p.images].sort((a, b) => (a.position ?? 0) - (b.position ?? 0)).map((i) => i.url) : [p.thumbnail].filter(Boolean));
  const specs = [
    ["Brand", p.brand], ["SKU", p.sku], ["Category", p.category_name], p.subcategory_name && ["Subcategory", p.subcategory_name],
    ["Weight", p.weight ? `${p.weight} kg` : null],
    p.length && p.width && p.height && ["Dimensions", `${p.length} × ${p.width} × ${p.height} cm`],
    ["Free shipping", p.free_shipping ? "Yes" : "No"],
  ].filter((r) => r && r[1]);
  const trackInventory = p.track_inventory !== false && p.stock != null;
  return {
    ...base,
    images,
    description: p.description ?? "",
    shortDescription: p.short_description ?? "",
    brand: p.brand ?? null,
    sku: p.sku ?? null,
    variants: p.has_variants ? p.variants ?? [] : [],
    freeShipping: Boolean(p.free_shipping),
    specs,
    inStock: !trackInventory || Number(p.stock) > 0,
    lowStock: trackInventory && Number(p.stock) > 0 && Number(p.stock) <= 5,
  };
}
