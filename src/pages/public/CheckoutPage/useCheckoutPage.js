// @ts-nocheck

import { useCheckoutPageContactComplete } from "./useCheckoutPageContactComplete";
import { useCheckoutPageBg } from "./useCheckoutPageBg";

/** State, data and handlers for CheckoutPage. */
export function useCheckoutPage() {
  const { addresses, delivery, pickAddress, agreed, bg, border, card, checkout, contact, contactSaved, discount, editingContact, editingSchedule, fetchCart, fetchCheckoutPreview, fg, hasLoaded, itemCount, items, loadError, loading, main, navigate, payment, placing, schedule, scheduleSaved, setAgreed, setCard, setContact, setContactSaved, setEditingContact, setEditingSchedule, setHasLoaded, setLoadError, setPayment, setPlacing, setSchedule, setScheduleSaved, shippingFee, subtotal, total } = useCheckoutPageBg();
  const { canPlaceOrder, contactComplete, handlePlaceOrder, saveContact, saveSchedule, scheduleComplete } = useCheckoutPageContactComplete({ delivery, agreed, checkout, contact, items, loading, navigate, payment, placing, schedule, setContactSaved, setEditingContact, setEditingSchedule, setPlacing, setScheduleSaved, total });

  return { addresses, delivery, pickAddress, agreed, bg, border, canPlaceOrder, card, contact, contactComplete, contactSaved, discount, editingContact, editingSchedule, fetchCart, fetchCheckoutPreview, fg, handlePlaceOrder, hasLoaded, itemCount, items, loadError, main, navigate, payment, placing, saveContact, saveSchedule, schedule, scheduleComplete, scheduleSaved, setAgreed, setCard, setContact, setEditingContact, setEditingSchedule, setHasLoaded, setLoadError, setPayment, setSchedule, shippingFee, subtotal, total };
}
