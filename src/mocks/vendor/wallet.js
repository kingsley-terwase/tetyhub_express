import { rules } from "@/config/platform";
import { hoursFromNow, daysFromNow } from "./bookings";

export const wallet = {
  available: 186400,
  pendingEscrow: 79200, // buyer-paid, not yet released
  releasedAwaitingPayout: 31680, // released, inside the payout delay
  lifetimeEarned: 2184500,
  lifetimeCommission: Math.round(2184500 * (rules.serviceCommission.default / (100 - rules.serviceCommission.default))),
  nextPayout: { amount: 31680, eta: hoursFromNow(30) },
  bank: { bankName: "GTBank", accountName: "SparkleCo Cleaning Services", last4: "4417", verified: true },
};

export const payouts = [
  { id: "po_118", amount: 94200, status: "paid", at: daysFromNow(-3), ref: "PAYOUT-118" },
  { id: "po_112", amount: 128800, status: "paid", at: daysFromNow(-9), ref: "PAYOUT-112" },
  { id: "po_105", amount: 76400, status: "paid", at: daysFromNow(-16), ref: "PAYOUT-105" },
  { id: "po_099", amount: 61000, status: "paid", at: daysFromNow(-24), ref: "PAYOUT-099" },
];

export const ledger = [
  { id: "l1", at: hoursFromNow(-2), type: "escrow_in", label: "Booking TH-2471 paid", amount: 12000, status: "held" },
  { id: "l2", at: hoursFromNow(-6), type: "escrow_in", label: "Booking TH-2476 paid", amount: 21600, status: "held" },
  { id: "l3", at: daysFromNow(-1), type: "release", label: "Released — TH-2459", amount: 10560, status: "pending_payout" },
  { id: "l4", at: daysFromNow(-1), type: "commission", label: "Commission (12%) — TH-2459", amount: -1440, status: "settled" },
  { id: "l5", at: daysFromNow(-3), type: "payout", label: "Payout to GTBank ••4417", amount: -94200, status: "settled" },
  { id: "l6", at: daysFromNow(-4), type: "release", label: "Released — TH-2452", amount: 27456, status: "settled" },
  { id: "l7", at: daysFromNow(-4), type: "commission", label: "Commission (12%) — TH-2452", amount: -3744, status: "settled" },
  { id: "l8", at: daysFromNow(-9), type: "refund", label: "Partial refund — TH-2440 (pending dispute)", amount: 0, status: "review" },
];

export const disputes = [
  {
    id: "dp_031",
    bookingRef: "TH-2440",
    service: "Small Office Cleaning",
    customer: "Peak Foods",
    amount: 25000,
    openedAt: daysFromNow(-2),
    status: "awaiting_provider",
    respondWithinHours: 20,
    reason: "Two rooms were not cleaned",
    buyerClaim: "The cleaners left after about 2 hours and the store room and the second office were not touched.",
    evidence: ["Buyer photo ×3", "Chat history (14 messages)", "Job-started / job-finished timestamps"],
    proposedOutcome: "Partial refund 30%",
  },
  {
    id: "dp_024",
    bookingRef: "TH-2398",
    service: "Deep Home Cleaning (up to 3 rooms)",
    customer: "Bola T.",
    amount: 12000,
    openedAt: daysFromNow(-19),
    status: "resolved",
    outcome: "Payment released to provider",
    reason: "Late arrival",
    resolvedAt: daysFromNow(-17),
  },
];
