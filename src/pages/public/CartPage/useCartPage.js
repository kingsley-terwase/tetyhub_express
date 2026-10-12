// @ts-nocheck

import { useMemo } from "react";

import { PROMO_CODES } from "./data";
import { useCartPageBg } from "./useCartPageBg";

/** State, data and handlers for CartPage. */
export function useCartPage() {
  const { bg, border, fg, grouped, hasLoaded, items, loadCart, loadError, loading, main, moveToCart, moveToSaved, navigate, pendingId, promo, promoError, promoInput, removeItem, removeSaved, saved, serverDiscount, serverTotal, setHasLoaded, setPromo, setPromoError, setPromoInput, setQty, shippingFee, subtotal } = useCartPageBg();

  const savingsTotal = useMemo(
    () =>
      items.reduce(
        (sum, it) =>
          sum + (it.originalPrice && it.originalPrice > it.price
            ? (it.originalPrice - it.price) * it.qty
            : 0),
        0,
      ),
    [items],
  );

  // Server totals first; local promo discount layered on top.
  const promoDiscount = promo ? Math.round(subtotal * promo.rate * 100) / 100 : 0;
  const discount = serverDiscount + promoDiscount;
  const total = Math.max(0, serverTotal - promoDiscount);
  const itemCount = items.reduce((n, it) => n + it.qty, 0);

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setPromo({ code, rate: PROMO_CODES[code] });
      setPromoError("");
      setPromoInput("");
    } else {
      setPromo(null);
      setPromoError("That code isn't valid or has expired.");
    }
  };

  // The checkout page loads its own preview, so we just navigate.
  const goToCheckout = () => {
    if (loading) return;
    navigate("/checkout");
  };

  return { applyPromo, bg, border, discount, fg, goToCheckout, grouped, hasLoaded, itemCount, items, loadCart, loadError, loading, main, moveToCart, moveToSaved, navigate, pendingId, promo, promoError, promoInput, removeItem, removeSaved, saved, savingsTotal, setHasLoaded, setPromoInput, setQty, shippingFee, subtotal, total };
}
