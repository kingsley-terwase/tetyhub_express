/**
 * Maps the services API (GET /services, GET /service/view/:id) onto the shape the
 * service cards and detail page render. Every field is optional on the wire, so
 * each read has a sensible fallback.
 */
const asList = (v) => (Array.isArray(v) ? v : typeof v === "string" && v.trim() ? v.split(/\n|;|\|/).map((x) => x.trim()).filter(Boolean) : []);

export function normalizePackage(p = {}) {
  return {
    id: p.id,
    name: p.name ?? p.title ?? "Package",
    price: Number(p.price ?? p.base_price) || 0,
    turnaround: p.duration ?? p.delivery_time ?? p.turnaround ?? null,
    features: asList(p.features ?? p.includes ?? p.description),
    excludes: asList(p.excludes),
    buyerProvides: asList(p.buyer_provides ?? p.requirements),
    highlighted: Boolean(p.is_popular ?? p.highlighted),
  };
}

export function normalizeService(s = {}) {
  const packages = (s.packages ?? []).map(normalizePackage);
  const images = (s.images ?? []).map((i) => (typeof i === "string" ? i : i?.url)).filter(Boolean);
  const startingPrice = Number(s.base_price ?? s.price) || Math.min(...packages.map((p) => p.price).filter(Boolean), Infinity);
  const vendor = s.vendor ?? s.store ?? {};
  return {
    id: s.id,
    title: s.name ?? s.title ?? "Service",
    description: s.description ?? "",
    image: s.thumbnail || images[0] || null,
    images,
    category: String(s.category_id ?? s.category?.id ?? s.category_name ?? ""),
    categoryName: s.category_name ?? s.category?.name ?? "Services",
    vendorId: s.vendor_id ?? vendor.id ?? null,
    providerName: s.vendor_name ?? s.store_name ?? vendor.business_name ?? vendor.name ?? "TetyHub provider",
    location: s.location ?? s.city ?? vendor.city ?? "Nigeria",
    rating: Number(s.avg_rating ?? s.rating) || 0,
    ratingCount: s.review_count ?? s.rating_count ?? 0,
    startingPrice: Number.isFinite(startingPrice) ? startingPrice : 0,
    priceType: "fixed price",
    verified: s.vendor_verified ?? vendor.is_verified ?? true,
    responseTime: s.response_time ?? "",
    completedJobs: s.completed_bookings ?? s.bookings_count ?? 0,
    duration: s.duration ?? (s.duration_minutes ? `${s.duration_minutes} min` : "Flexible"),
    includes: asList(s.includes ?? packages[0]?.features),
    excludes: asList(s.excludes),
    buyerProvides: asList(s.buyer_provides),
    packages,
    currency: s.currency?.code ?? s.currency_code ?? "NGN",
  };
}
