// @ts-nocheck
import { useCallback } from "react";
import { PAYMENT_METHODS } from "./data";
import { makeIdempotencyKey } from "./lib";

/** Part of useCheckoutPage: contactComplete, scheduleComplete, saveContact, saveSchedule… */
export function useCheckoutPageContactComplete({ agreed, checkout, delivery, contact, items, loading, navigate, payment, placing, schedule, setContactSaved, setEditingContact, setEditingSchedule, setPlacing, setScheduleSaved, total }) {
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
      expected_total: total.toFixed(2),
      idempotency_key: makeIdempotencyKey(),
      // Courier quotes the buyer picked (omitted when nothing ships).
      shipping_quote_ids: delivery.quoteIds.length ? delivery.quoteIds.join(",") : undefined,
    };

    const res = await checkout(orderDetails);
    setPlacing(false);

    // checkout() already fires notifyError internally on failure.
    if (!res.success) return;

    const authorizationUrl = res.result?.payment?.authorization_url;
    if (authorizationUrl) {
      // Real navigation away from the app, not a client-side route.
      window.location.href = authorizationUrl;
      return;
    }

    navigate("/order-confirmed", {
      state: { orderId: res.result?.order_id },
    });
  }, [canPlaceOrder, delivery.quoteIds, payment, contact, schedule, total, checkout, navigate, setPlacing]);

  return { canPlaceOrder, contactComplete, handlePlaceOrder, saveContact, saveSchedule, scheduleComplete };
}
