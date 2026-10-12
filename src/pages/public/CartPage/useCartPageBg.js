// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/Hooks/cart";
import { useState, useEffect, useMemo } from "react";
import { sleep, normalizeCart } from "./lib";

/** Part of useCartPage: bg, fg, border, main… */
export function useCartPageBg() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();

  const {
    cart,
    loading,
    addToCart,
    updateCartItem,
    removeFromCart,
    fetchCart,
  } = useCart();

  // "Saved for later" has no backing endpoint, so it's client-only state:
  // saving removes the item from the server cart and holds it here; moving it
  // back calls addToCart again. It won't survive a refresh.
  const [saved, setSaved] = useState([]);
  const [pendingId, setPendingId] = useState(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [loadError, setLoadError] = useState("");

  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState(null); // { code, rate }
  const [promoError, setPromoError] = useState("");

  // Re-fetch the cart quietly (no error toast) after any change.
  const refresh = () => fetchCart({ silent: true });

  // Initial load, with one automatic retry in case the first request fails
  // (e.g. before the auth token is attached).
  const loadCart = async () => {
    setLoadError("");
    let res = await fetchCart({ silent: true });
    if (!res?.success) {
      await sleep(700);
      res = await fetchCart({ silent: true });
    }
    if (!res?.success) {
      setLoadError(res?.message || "We couldn't load your cart. Please try again.");
    }
    setHasLoaded(true);
  };

  useEffect(() => {
    loadCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const {
    items,
    subtotal,
    discount: serverDiscount,
    shippingFee,
    total: serverTotal,
  } = useMemo(() => normalizeCart(cart), [cart]);

  const setQty = async (item, delta) => {
    const newQty = Math.max(1, Math.min(item.stock, item.qty + delta));
    if (newQty === item.qty) return;
    setPendingId(item.id);
    const res = await updateCartItem(item.productId, newQty, item.variantId);
    if (res?.success) await refresh();
    setPendingId(null);
  };

  const removeItem = async (item) => {
    setPendingId(item.id);
    const res = await removeFromCart(item.id);
    if (res?.success) await refresh();
    setPendingId(null);
  };

  const moveToSaved = async (item) => {
    setPendingId(item.id);
    const res = await removeFromCart(item.id);
    if (res?.success) {
      setSaved((prev) => [...prev, item]);
      await refresh();
    }
    setPendingId(null);
  };

  const moveToCart = async (item) => {
    setPendingId(item.id);
    const res = await addToCart(item.productId, item.qty || 1, item.variantId);
    if (res?.success) {
      setSaved((prev) => prev.filter((x) => x.id !== item.id));
      await refresh();
    }
    setPendingId(null);
  };

  const removeSaved = (id) => setSaved((prev) => prev.filter((x) => x.id !== id));

  const grouped = useMemo(() => {
    const map = new Map();
    items.forEach((it) => {
      if (!map.has(it.sellerId)) {
        map.set(it.sellerId, {
          sellerId: it.sellerId,
          sellerName: it.sellerName,
          sellerVerified: it.sellerVerified,
          rows: [],
        });
      }
      map.get(it.sellerId).rows.push(it);
    });
    return [...map.values()];
  }, [items]);

  return { bg, border, fg, grouped, hasLoaded, items, loadCart, loadError, loading, main, moveToCart, moveToSaved, navigate, pendingId, promo, promoError, promoInput, removeItem, removeSaved, saved, serverDiscount, serverTotal, setHasLoaded, setPromo, setPromoError, setPromoInput, setQty, shippingFee, subtotal };
}
