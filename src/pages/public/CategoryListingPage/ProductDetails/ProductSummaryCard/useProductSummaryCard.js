// @ts-nocheck
import { useCart } from "@/Hooks/cart";

/** State, data and handlers for ProductSummaryCard. */
export function useProductSummaryCard({ product, fg, border, main, bg }) {
  const { addToCart, loading } = useCart();

  const price = Number(product.price) || 0;
  const originalPrice = product.compare_at_price
    ? Number(product.compare_at_price)
    : null;
  // Backend already computes discount — only fall back to computing it
  // ourselves if it didn't send one.
  const discount =
    product.discount ??
    (originalPrice ? Math.round(100 - (price / originalPrice) * 100) : null);

  // Real API sends `images` as an array of { url, is_primary } objects, or
  // `thumbnail` as a plain string — not the flat images[0] string the mock had.
  const primaryImage =
    product.images?.find((img) => img.is_primary)?.url ||
    product.images?.[0]?.url ||
    product.thumbnail;

  const outOfStock = product.track_inventory && product.stock <= 0;

  const handleAddToCart = () => {
    if (outOfStock) return;
    // NOTE: product.has_variants — if true, the backend likely expects a
    // variant_id on /cart/items/add, and this fires without one. Flag if
    // your variant products 400/422 here; we'd need a variant selector
    // before this button, not just a bare product_id add.
    addToCart(product.id, 1);
  };

  return { discount, handleAddToCart, loading, originalPrice, outOfStock, price, primaryImage };
}
