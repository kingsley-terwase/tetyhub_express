// @ts-nocheck
export const COUPONS = [
  {
    id: "c1",
    code: "WELCOME10",
    type: "10% off",
    cap: "Max ₦5,000",
    used: 842,
    limit: 2000,
    expires: "31 Dec 2026",
    status: "live",
  },
  {
    id: "c2",
    code: "LEKKI2K",
    type: "₦2,000 off",
    cap: "Min spend ₦15,000",
    used: 118,
    limit: 300,
    expires: "20 Aug 2026",
    status: "live",
  },
  {
    id: "c3",
    code: "SELLERBOOST",
    type: "15% off",
    cap: "New sellers only",
    used: 44,
    limit: 200,
    expires: "1 Sep 2026",
    status: "scheduled",
  },
  {
    id: "c4",
    code: "EASTER25",
    type: "25% off",
    cap: "Max ₦8,000",
    used: 610,
    limit: 610,
    expires: "1 Apr 2026",
    status: "expired",
  },
];

export const TABS = [
  { key: "live", label: "Live" },
  { key: "scheduled", label: "Scheduled" },
  { key: "expired", label: "Expired" },
];
