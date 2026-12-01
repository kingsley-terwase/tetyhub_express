// @ts-nocheck
/**
 * Vendor data access (Postman: "Vendor Dashboard", "Service Bookings", "Orders", "Payments").
 * In sample mode (VITE_USE_SAMPLE_DATA=true) calls resolve from src/mocks/vendor.js instead.
 */
import axiosInstance from "@/Utils/AxiosInstance";
import { USE_MOCKS } from "@/config/platform";
import { extractList } from "@/lib/marketplace";
import { adaptBooking, adaptTransaction, toKpis, toLowStock, toSeries } from "@/lib/vendorAdapters";
import { mock } from "@/mocks/vendor";

const clone = (v) => JSON.parse(JSON.stringify(v));
const sample = async (v) => { await new Promise((r) => setTimeout(r, 400)); return clone(v); };
const unwrap = (res) => { if (res.data?.success === false) throw new Error(res.data?.message || "Request failed"); return res.data?.result ?? res.data; };
const get = async (url, params) => unwrap(await axiosInstance.get(url, { params }));
const patch = async (url, body) => unwrap(await axiosInstance.patch(url, body));
const settled = (r, fallback) => (r.status === "fulfilled" ? r.value : fallback);

export const vendorApi = {
  async overview() {
    if (USE_MOCKS) return sample(mock.overview);
    const [o, c, l, b] = await Promise.allSettled([get("/vendor/dashboard/overview"), get("/vendor/dashboard/revenue-chart"), get("/vendor/dashboard/low-stock"), get("/vendor/bookings", { limit: 20, offset: 0 })]);
    const bookings = extractList(settled(b, [])).map(adaptBooking);
    const raw = settled(o, {});
    return {
      kpis: toKpis(raw?.overview ?? raw),
      series: toSeries(settled(c, [])?.chart ?? settled(c, [])),
      lowStock: toLowStock(settled(l, [])),
      upcomingBookings: bookings.filter((x) => ["requested", "confirmed", "in_progress"].includes(x.status)),
      recentActivity: bookings.slice(0, 6),
      pendingRequests: bookings.filter((x) => x.status === "requested").length,
    };
  },
  async bookings() { return USE_MOCKS ? sample(mock.bookings) : extractList(await get("/vendor/bookings", { limit: 50, offset: 0 })).map(adaptBooking); },
  respondToBooking: (id, decision) => (USE_MOCKS ? sample({ ok: true }) : patch(`/vendor/bookings/${id}/decision`, { decision: decision === "accept" ? "accepted" : "declined", status: decision === "accept" ? "accepted" : "declined" })),
  markBookingStarted: (id) => (USE_MOCKS ? sample({ ok: true }) : patch(`/vendor/bookings/${id}/status`, { status: "in_progress" })),
  markBookingComplete: (id, proof) => (USE_MOCKS ? sample({ ok: true }) : patch(`/vendor/bookings/${id}/status`, { status: "completed", ...proof })),
  async transactions() { return USE_MOCKS ? sample(mock.ledger) : extractList(await get("/vendor/transactions", { limit: 50, offset: 0 })).map(adaptTransaction); },
};
