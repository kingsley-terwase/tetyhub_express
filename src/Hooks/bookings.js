// @ts-nocheck
import { useCallback, useState } from "react";
import axiosInstance from "@/Utils/AxiosInstance";
import { getErrorMessage } from "@/Utils/Msg";
import { useNotification } from "@/contexts/notification";

const uuid = () => (crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);
const payUrl = (r) => r?.authorization_url ?? r?.payment_url ?? r?.checkout_url ?? r?.payment?.authorization_url ?? null;

/**
 * Customer booking flow (Postman: "Service Bookings").
 *   POST /service/book  →  POST /bookings/:id/payment  →  redirect to Paystack
 */
export function useBookService() {
  const { success, error } = useNotification();
  const [busy, setBusy] = useState(false);

  const book = useCallback(async ({ service, packageItem, scheduledFor, location, note }) => {
    setBusy(true);
    try {
      const total = packageItem?.price || service.startingPrice;
      const res = await axiosInstance.post("/service/book", {
        service_id: service.id,
        ...(packageItem?.id ? { package_id: packageItem.id } : {}),
        idempotency_key: uuid(),
        scheduled_for: scheduledFor,
        gateway: "paystack",
        expected_currency: service.currency || "NGN",
        expected_total: total,
        location,
        note,
      });
      const result = res.data?.result ?? {};
      success(res.data?.message || "Booking request sent");
      let url = payUrl(result);
      const bookingId = result.id ?? result.booking?.id ?? result.booking_id;
      if (!url && bookingId) {
        const pay = await axiosInstance.post(`/bookings/${bookingId}/payment`).catch(() => null);
        url = payUrl(pay?.data?.result);
      }
      return { ok: true, bookingId, paymentUrl: url };
    } catch (e) {
      error(getErrorMessage(e, "Could not send your booking request"));
      return { ok: false };
    } finally { setBusy(false); }
  }, [success, error]);

  return { book, busy };
}
