// @ts-nocheck

import { useCheckoutPageContactComplete } from "./useCheckoutPageContactComplete";
import { useCheckoutPageBg } from "./useCheckoutPageBg";

/** State, data and handlers for CheckoutPage. */
export function useCheckoutPage() {
  const { agreed, applyPromo, bg, border, card, checkout, contact, contactSaved, discount, editingContact, editingSchedule, fetchCart, fetchCheckoutPreview, fg, hasLoaded, itemCount, items, loadError, loading, main, navigate, payment, placing, promo, promoError, promoInput, schedule, scheduleSaved, setAgreed, setCard, setContact, setContactSaved, setEditingContact, setEditingSchedule, setHasLoaded, setLoadError, setPayment, setPlacing, setPromo, setPromoInput, setSchedule, setScheduleSaved, shippingFee, subtotal, total } = useCheckoutPageBg();
  const { canPlaceOrder, contactComplete, handlePlaceOrder, saveContact, saveSchedule, scheduleComplete } = useCheckoutPageContactComplete({ agreed, checkout, contact, items, loading, navigate, payment, placing, schedule, scheduleSaved, setContactSaved, setEditingContact, setEditingSchedule, setPlacing, setScheduleSaved, total });

  return { agreed, applyPromo, bg, border, canPlaceOrder, card, contact, contactComplete, contactSaved, discount, editingContact, editingSchedule, fetchCart, fetchCheckoutPreview, fg, handlePlaceOrder, hasLoaded, itemCount, items, loadError, main, navigate, payment, placing, promo, promoError, promoInput, saveContact, saveSchedule, schedule, scheduleComplete, scheduleSaved, setAgreed, setCard, setContact, setEditingContact, setEditingSchedule, setHasLoaded, setLoadError, setPayment, setPromo, setPromoInput, setSchedule, shippingFee, subtotal, total };
}
