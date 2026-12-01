/**
 * ════════════════════════════════════════════════════════════════════════════
 *  TetyHub — PLATFORM RULES  (from "TetyHub Complete Plan", Parts A & B)
 * ════════════════════════════════════════════════════════════════════════════
 *  Every number, window and feature switch the product quotes to users lives
 *  here, so copy on the landing page, checkout, policies, vendor dashboard and
 *  admin screens can never disagree with each other.
 */

/**
 * Sample data is OFF by default so a launched site never shows fake products.
 * Set VITE_USE_SAMPLE_DATA=true in .env to demo the storefront against an empty database.
 */
export const USE_SAMPLE_DATA = import.meta.env?.VITE_USE_SAMPLE_DATA === "true";
/** Vendor screens whose endpoints don't exist yet use mocks only in sample mode. */
export const USE_MOCKS = USE_SAMPLE_DATA;

export const rules = {
  /* B1 — earn from one thing only: commission on completed jobs */
  serviceCommission: { min: 10, max: 15, default: 12 }, // % of each completed booking
  productCommission: { min: 5, max: 15, default: 8 }, // % by category (A5.1)
  buyerServiceFee: { min: 2, max: 3, default: 2.5 }, // % shown to buyer at checkout

  /* B3 — keep the offer simple while learning */
  maxBookingValue: 100000, // ₦ cap per booking at launch (plan: ₦50k–₦100k)
  fixedPricePackagesOnly: true,

  /* B4 — handle the money carefully */
  escrowAutoReleaseHours: { min: 48, max: 72, default: 72 },
  payoutDelayHours: { min: 24, max: 48, default: 48 }, // after release
  allowPartialRefunds: true,

  /* B6 — reduce disputes before they happen */
  cancellation: {
    freeUntilHoursBefore: 24, // free cancellation window
    lateFeePercent: 30, // partial fee after the window
    providerNoShowPenalty: "Full refund to buyer + strike on provider",
  },
  disputeWindowHours: 48, // buyer must raise an issue within this after completion
  bookingResponseHours: 12, // provider accept/decline window
  strikes: { warnAt: 1, suspendAt: 3 },

  /* B2 — who and what is on the platform (not limited to any single city) */
  inviteOnly: true,
  serviceCategories: [
    { id: "cleaning", label: "Home & Office Cleaning" },
    { id: "design", label: "Graphic Design" },
    { id: "tutoring", label: "Tutoring & Lessons" },
    { id: "photography", label: "Photography & Video" },
    { id: "repairs", label: "Phone & Laptop Repair" },
    { id: "beauty", label: "Beauty & Makeup" },
    { id: "events", label: "Events & Catering" },
    { id: "home", label: "Plumbing & Electrical" },
    { id: "tech", label: "Web & App Development" },
    { id: "fitness", label: "Fitness & Wellness" },
    { id: "logistics", label: "Delivery & Moving" },
    { id: "business", label: "Business & Legal Help" },
  ],

  /* B10 — 90-day health targets shown on admin + vendor scorecards */
  targets: {
    completionRate: 90, // % bookings completed
    disputeRate: 5, // % — aim for under
    repeatBookingRate: 25, // %
    onPlatformPayments: 95, // % paid through platform
    avgRating: 4.5,
    disputeResolutionHours: 72,
  },
};

/**
 * Feature switches — Plan B9 "leave out for now". The code for these pages is
 * kept, but they stay hidden from navigation until you flip them on.
 */
export const features = {
  subscriptions: true, // vendor plans & billing — live (GET /vendor/subscriptions/me)
  promotedListings: false,
  campaigns: false,
  aiAgents: false,
  quotes: false,
  milestones: false,
  recurringBookings: false,
  tipping: false,
  loyalty: false,
  giftCards: false,
};

/** Seller verification steps (B2 "verify lightly but properly"). */
export const verificationSteps = [
  { id: "phone", title: "Phone verified", detail: "One-time code sent by SMS" },
  { id: "id", title: "Government ID", detail: "NIN, driver's licence or passport — checked by a person" },
  { id: "selfie", title: "Selfie match", detail: "A quick selfie compared with your ID photo" },
  { id: "bank", title: "Bank account match", detail: "Account name must match the name on your ID" },
  { id: "portfolio", title: "Past work", detail: "Portfolio or examples for your category" },
];

/* ───────────────────────────── money helpers ─────────────────────────────── */

export function formatNaira(value, { compact = false } = {}) {
  const n = Number(value) || 0;
  if (compact && Math.abs(n) >= 1000) {
    return (
      "₦" +
      new Intl.NumberFormat("en-NG", {
        notation: "compact",
        maximumFractionDigits: 1,
      }).format(n)
    );
  }
  return (
    "₦" +
    new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(n)
  );
}

/** Splits a booking price into buyer fee / platform commission / provider payout. */
export function splitBooking(
  price,
  commissionPct = rules.serviceCommission.default,
  buyerFeePct = rules.buyerServiceFee.default,
) {
  const commission = Math.round((price * commissionPct) / 100);
  const buyerFee = Math.round((price * buyerFeePct) / 100);
  return {
    price,
    buyerFee,
    buyerPays: price + buyerFee,
    commission,
    providerPayout: price - commission,
    platformEarns: commission + buyerFee,
  };
}
