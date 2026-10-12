// @ts-nocheck
import { useState, useEffect } from "react";

/**
 * Maps the real API product shape onto the fields this page's JSX expects.
 * Centralised here so the rest of the component can keep reading
 * PRODUCT.price / PRODUCT.images / etc. without caring about the API's
 * actual field names (price as a string, images as objects, etc).
 */
export function mapApiProduct(p) {
  const price = Number(p.price) || 0;
  const originalPrice = p.compare_at_price ? Number(p.compare_at_price) : null;

  const images =
    p.images?.length > 0
      ? p.images
          .slice()
          .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
          .map((img) => img.url)
      : p.thumbnail
      ? [p.thumbnail]
      : [];

  // No dedicated "size" concept in the API — if this product has variants,
  // surface them as selectable options using whatever label is available
  // (variant.name, falling back to its SKU since name was null in the
  // sample response). If your variants actually carry proper size/color
  // data via option_values, swap this line to read from there instead.
  const sizes =
    p.has_variants && p.variants?.length > 0
      ? p.variants.map((v) => v.name || v.sku)
      : [];

  const specs = [
    ["Brand", p.brand],
    ["SKU", p.sku],
    ["Category", p.category_name],
    p.subcategory_name && ["Subcategory", p.subcategory_name],
    ["Weight", p.weight ? `${p.weight}kg` : null],
    p.length &&
      p.width &&
      p.height && [
        "Dimensions",
        `${p.length} × ${p.width} × ${p.height} cm`,
      ],
    ["Free shipping", p.free_shipping ? "Yes" : "No"],
    ["Condition", "New"],
  ].filter((row) => row && row[1]);

  return {
    id: p.id,
    name: p.name,
    price,
    originalPrice,
    rating: p.avg_rating ? Number(p.avg_rating) : 0,
    ratingCount: p.review_count || 0,
    stockCount: p.stock ?? 0,
    trackInventory: p.track_inventory,
    category: p.category_name || "Products",
    images: images.length > 0 ? images : ["/Image/placeholder-product.png"],
    sizes,
    hasVariants: p.has_variants,
    variants: p.variants || [],
    description: p.description,
    shortDescription: p.short_description,
    specs,
    isFeatured: p.is_featured,
    freeShipping: p.free_shipping,
    official: false, // no "official store" concept in the API yet
  };
}

export function useDispatchCountdown(cutoffHour = 18) {
  const [label, setLabel] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const cutoff = new Date();
      cutoff.setHours(cutoffHour, 0, 0, 0);
      const diffMs = cutoff - now;
      if (diffMs <= 0) {
        setLabel("tomorrow's dispatch window");
        return;
      }
      const hrs = Math.floor(diffMs / 3_600_000);
      const mins = Math.floor((diffMs % 3_600_000) / 60_000);
      setLabel(`the next ${hrs}hrs ${mins}mins`);
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [cutoffHour]);

  return label;
}

export function formatDateRange(daysFromNow, spanDays) {
  const start = new Date();
  start.setDate(start.getDate() + daysFromNow);
  const end = new Date(start);
  end.setDate(end.getDate() + spanDays);
  const opts = { day: "numeric", month: "long" };
  return `${start.toLocaleDateString("en-GB", opts)} and ${end.toLocaleDateString("en-GB", opts)}`;
}
