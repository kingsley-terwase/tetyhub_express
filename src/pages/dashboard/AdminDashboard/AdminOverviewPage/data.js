// @ts-nocheck
// ---- Mock data — wire these up to real admin queries ----
export const REVENUE_SERIES = [
  { day: "Mon", revenue: 182000 },
  { day: "Tue", revenue: 219500 },
  { day: "Wed", revenue: 164000 },
  { day: "Thu", revenue: 258000 },
  { day: "Fri", revenue: 301500 },
  { day: "Sat", revenue: 342000 },
  { day: "Sun", revenue: 276000 },
];

export const PENDING_SELLERS = [
  {
    id: "s1",
    name: "Kaduna Kitchens",
    category: "Home services",
    waiting: "2d",
  },
  {
    id: "s2",
    name: "Bright Frame Studio",
    category: "Photography",
    waiting: "6h",
  },
  { id: "s3", name: "Ilé Repairs Co.", category: "Handyman", waiting: "1d" },
];

export const FLAGGED_LISTINGS = [
  {
    id: "l1",
    title: "iPhone 13 Pro — brand new sealed",
    seller: "TechDeals NG",
    reason: "Suspected counterfeit claim",
  },
  {
    id: "l2",
    title: "3-bedroom shortlet, Lekki",
    seller: "UrbanStay",
    reason: "Duplicate listing",
  },
];

export const RECENT_ORDERS = [
  {
    id: "TH-402911",
    customer: "Amaka O.",
    seller: "SparkleCo",
    amount: 16500,
    status: "completed",
  },
  {
    id: "TH-402910",
    customer: "Bayo A.",
    seller: "Studio Nine",
    amount: 45000,
    status: "in_progress",
  },
  {
    id: "TH-402909",
    customer: "Chiamaka N.",
    seller: "FixIt Pros",
    amount: 8000,
    status: "disputed",
  },
  {
    id: "TH-402908",
    customer: "David E.",
    seller: "GreenThumb",
    amount: 22000,
    status: "confirmed",
  },
];

export const ACTIVITY = [
  {
    id: "a1",
    text: "Approved seller \u201cNaija Cleaners\u201d",
    time: "12m ago",
    tone: "approved",
  },
  {
    id: "a2",
    text: "Rejected listing \u201cUsed generator, no receipt\u201d",
    time: "48m ago",
    tone: "rejected",
  },
  {
    id: "a3",
    text: "Refunded order TH-402877 (₦12,000)",
    time: "1h ago",
    tone: "pending",
  },
  {
    id: "a4",
    text: "New dispute opened on TH-402909",
    time: "2h ago",
    tone: "flagged",
  },
  {
    id: "a5",
    text: "Payout batch of ₦1.8M sent to 34 sellers",
    time: "5h ago",
    tone: "approved",
  },
];

export const RANGE_TABS = [
  { key: "7d", label: "7 days" },
  { key: "30d", label: "30 days" },
  { key: "90d", label: "90 days" },
];
