import { rules } from "@/config/platform";
import { daysFromNow, sum, earnings, bookings, orders } from "./bookings";
import { wallet, payouts, ledger, disputes } from "./wallet";

export const verification = {
  status: "verified", // verified | in_review | action_needed
  approvedAt: daysFromNow(-62),
  steps: [
    { id: "phone", status: "done", note: "+234 80•• ••• 421 verified" },
    { id: "id", status: "done", note: "NIN reviewed by TetyHub team" },
    { id: "selfie", status: "done", note: "Selfie matched ID photo" },
    { id: "bank", status: "done", note: "GTBank account name matches your ID" },
    { id: "portfolio", status: "done", note: "6 work samples approved" },
  ],
};

export const performance = {
  windowDays: 90,
  completionRate: 94,
  disputeRate: 3.2,
  avgRating: 4.9,
  ratingCount: 214,
  repeatRate: 31,
  responseMinutes: 38,
  strikes: 0,
};

export const actions = [
  { id: "a1", severity: "urgent", title: "2 booking requests need a reply", detail: `Accept or decline within ${rules.bookingResponseHours} hours or they expire.`, cta: "Review requests", path: "/dashboard/seller/bookings" },
  { id: "a2", severity: "urgent", title: "Dispute on TH-2440 needs your response", detail: "Add your side and any proof within 20 hours.", cta: "Respond", path: "/dashboard/seller/disputes" },
  { id: "a3", severity: "normal", title: "Upload proof of completion for TH-2471", detail: "Photos of finished work help payment release faster.", cta: "Open booking", path: "/dashboard/seller/bookings" },
  { id: "a4", severity: "normal", title: "1 order is ready to ship", detail: "ORD-9112 · Wireless Earbuds Pro", cta: "View order", path: "/dashboard/seller/orders" },
  { id: "a5", severity: "info", title: "Reply to a new 5★ review", detail: "Public replies build trust with new buyers.", cta: "Reply", path: "/dashboard/seller/reviews" },
];

export const overview = {
  store: { name: "SparkleCo Cleaning", category: "Home & Office Cleaning", commissionPct: rules.serviceCommission.default },
  wallet,
  kpis: {
    revenue30: sum(earnings, "gross"),
    net30: sum(earnings, "net"),
    bookings30: 38,
    bookingsDeltaPct: 14,
    revenueDeltaPct: 9,
    upcoming: bookings.filter((b) => ["confirmed", "requested"].includes(b.status)).length,
    toFulfil: orders.filter((o) => o.status === "to_ship").length,
  },
  earnings,
  actions,
  upcomingBookings: bookings.filter((b) => ["requested", "confirmed", "in_progress"].includes(b.status)),
  recentActivity: bookings.slice(0, 6),
  performance,
  verification,
};

export const mock = { overview, bookings, orders, wallet, payouts, ledger, disputes, verification, performance };
