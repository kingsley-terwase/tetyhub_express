// @ts-nocheck
export const REVIEWS = [
  {
    id: "r1",
    reviewer: "Sadiq Bello",
    target: "TechDeals NG",
    rating: 1,
    text: "This seller is a total scam, never buy from them, waste of money and time!!!",
    reason: "Reported by seller — suspected competitor attack",
    status: "flagged",
    date: "3h ago",
  },
  {
    id: "r2",
    reviewer: "Ngozi Iwu",
    target: "Studio Nine",
    rating: 5,
    text: "Absolutely loved working with them on our new brand identity. Highly recommend!",
    reason: "Reported — suspected incentivized/fake review",
    status: "flagged",
    date: "1d ago",
  },
  {
    id: "r3",
    reviewer: "Peter Chukwu",
    target: "FixIt Pros",
    rating: 4,
    text: "Good service overall, technician arrived a bit late but fixed the issue.",
    reason: null,
    status: "approved",
    date: "2d ago",
  },
  {
    id: "r4",
    reviewer: "Anonymous",
    target: "UrbanStay",
    rating: 2,
    text: "Contains contact details and links outside the platform, violates guidelines.",
    reason: "Auto-flagged — off-platform contact info detected",
    status: "flagged",
    date: "4d ago",
  },
];

export const TABS = [
  { key: "flagged", label: "Flagged" },
  { key: "approved", label: "Approved" },
  { key: "removed", label: "Removed" },
];
