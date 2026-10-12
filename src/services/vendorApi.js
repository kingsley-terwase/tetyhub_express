// @ts-nocheck
/**
 * Vendor data access. While USE_MOCKS is true every call resolves from
 * src/mocks/vendor.js after a short delay. When the real endpoints are ready:
 *   1. set USE_MOCKS = false in src/config/platform.js
 *   2. check each `path` below against the backend and adjust the response
 *      unwrapping if the envelope differs (the app's convention is
 *      `{ success, result, message }`).
 */
import axiosInstance from "@/Utils/AxiosInstance";
import { USE_MOCKS } from "@/config/platform";
import { mock } from "@/mocks/vendor";

const delay = (ms = 450) => new Promise((r) => setTimeout(r, ms));
const clone = (v) => JSON.parse(JSON.stringify(v));

async function get(path, mockValue, params) {
  if (USE_MOCKS) {
    await delay();
    return clone(mockValue);
  }
  const res = await axiosInstance.get(path, { params });
  const { success, result, message } = res.data;
  if (!success) throw new Error(message || "Request failed");
  return result;
}

async function post(path, body, mockResult = { ok: true }) {
  if (USE_MOCKS) {
    await delay(600);
    return mockResult;
  }
  const res = await axiosInstance.post(path, body);
  const { success, result, message } = res.data;
  if (!success) throw new Error(message || "Request failed");
  return result;
}

export const vendorApi = {
  overview: () => get("/vendor/overview", mock.overview),
  bookings: (params) => get("/vendor/bookings", mock.bookings, params),
  respondToBooking: (id, decision) => post(`/vendor/bookings/${id}/respond`, { decision }),
  markBookingStarted: (id) => post(`/vendor/bookings/${id}/start`, {}),
  markBookingComplete: (id, proof) => post(`/vendor/bookings/${id}/complete`, { proof }),
  wallet: () => get("/vendor/wallet", { wallet: mock.wallet, payouts: mock.payouts, ledger: mock.ledger }),
  requestPayout: (amount) => post("/vendor/wallet/payout", { amount }),
  disputes: () => get("/vendor/disputes", mock.disputes),
  respondToDispute: (id, payload) => post(`/vendor/disputes/${id}/respond`, payload),
  verification: () => get("/vendor/verification", mock.verification),
};
