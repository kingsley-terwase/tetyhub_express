// @ts-nocheck
import { useCallback } from "react";
import { PAYMENT_METHODS } from "./data";
import { makeIdempotencyKey, normalizeCart } from "./lib";
import { useNotification } from "@/contexts/notification";

/** Part of useCheckoutPage: contactComplete, scheduleComplete, saveContact, saveSchedule… */
export function useCheckoutPageContactComplete({ agreed, checkout, delivery, contact, items, loading, navigate, payment, placing, schedule, setContactSaved, setEditingContact, setEditingSchedule, setPlacing, setScheduleSaved, total }) {
  const { error: notifyError } = useNotification();
  const contactComplete =
    contact.firstname.trim() &&
    contact.lastname.trim() &&
    contact.email.trim() &&
    contact.phone_one.trim() &&
    contact.address.trim() &&
    contact.city.trim() &&
    contact.state.trim() &&
    contact.country.trim();
  const scheduleComplete = delivery.complete;

  const saveContact = () => {
    if (!contactComplete) return;
    setContactSaved(true);
    setEditingContact(false);
    // A new/changed address means new courier quotes — always re-confirm delivery.
    setScheduleSaved(false);
    setEditingSchedule(true);
  };

  const saveSchedule = () => {
    if (!scheduleComplete) return;
    setScheduleSaved(true);
    setEditingSchedule(false);
  };

  const canPlaceOrder =
    contactComplete && scheduleComplete && agreed && !placing && !loading && items.length > 0;

  const handlePlaceOrder = useCallback(async () => {
    if (!canPlaceOrder) return;
    setPlacing(true);

    // Courier quote ids expire within seconds — renew them right now and use what comes back, not what was on screen.
    let quoteIds = [];
    let freshTotal = total;
    if (items.length) {
      const fresh = await delivery.refresh({ background: true });
      if (!fresh.success) {
        setPlacing(false);
        notifyError(fresh.message || "We couldn't confirm your delivery price. Please try again.");
        return;
      }
      quoteIds = fresh.quoteIds;
      if (fresh.preview) freshTotal = normalizeCart(fresh.preview).total;
      // Delivery price moved while the buyer was reading — show the new total instead of charging a different amount.
      if (Math.abs(freshTotal - total) > 0.009) {
        setPlacing(false);
        notifyError("Delivery pricing was updated. Please check your new total and place the order again.");
        return;
      }
    }

    const activeGateway = PAYMENT_METHODS.find((m) => m.key === payment)?.gateway ?? "paystack";

    const orderDetails = {
      firstname: contact.firstname,
      lastname: contact.lastname,
      phone_one: contact.phone_one,
      phone_two: contact.phone_two || undefined,
      address: contact.address,
      city: contact.city,
      state: contact.state,
      country: contact.country,
      zip_code: contact.zip_code,
      note: schedule.notes || undefined,
      email: contact.email,
      gateway: activeGateway,
      expected_currency: "NGN",
      expected_total: freshTotal.toFixed(2),
      idempotency_key: makeIdempotencyKey(),
      // Courier quotes the buyer picked (omitted when nothing ships).
      shipping_quote_ids: quoteIds.length ? quoteIds.join(",") : undefined,
    };

    const res = await checkout(orderDetails);
    setPlacing(false);

    // checkout() already fires notifyError internally on failure.
    if (!res.success) return;

    const authorizationUrl = res.result?.payment?.authorization_url;
    const placedOrderId = res.result?.order_id ?? res.result?.order?.id;
    if (placedOrderId) {
      // Survives the round-trip to Paystack so the confirmation page can find this exact order.
      try { sessionStorage.setItem("th_pending_order", String(placedOrderId)); } catch { /* storage blocked */ }
    }
    if (authorizationUrl) {
      // Real navigation away from the app, not a client-side route.
      window.location.href = authorizationUrl;
      return;
    }

    navigate("/order-confirmed", {
      state: { orderId: placedOrderId },
    });
  }, [canPlaceOrder, delivery, items.length, notifyError, payment, contact, schedule, total, checkout, navigate, setPlacing]);

  return { canPlaceOrder, contactComplete, handlePlaceOrder, saveContact, saveSchedule, scheduleComplete };
}
