// @ts-nocheck
export const DISPUTES = [
  {
    id: "d1",
    order: "TH-402909",
    buyer: "Chiamaka Nwosu",
    seller: "FixIt Pros",
    amount: 8000,
    reason: "Job not completed as described",
    status: "open",
    opened: "2h ago",
    thread: [
      {
        from: "Buyer",
        text: "The plumber left without fixing the leak, only diagnosed it.",
      },
      {
        from: "Seller",
        text: "We sent a follow-up technician same day, buyer wasn't available.",
      },
    ],
  },
  {
    id: "d2",
    order: "TH-402881",
    buyer: "Tunde Alaba",
    seller: "TechDeals NG",
    amount: 62000,
    reason: "Item not as described",
    status: "investigating",
    opened: "1d ago",
    thread: [
      {
        from: "Buyer",
        text: "Received a used phone, listing said brand new sealed.",
      },
      {
        from: "Admin",
        text: "Requested photos from both sides for comparison.",
      },
    ],
  },
  {
    id: "d3",
    order: "TH-402760",
    buyer: "Grace Effiong",
    seller: "Naija Cleaners",
    amount: 18000,
    reason: "Booking no-show",
    status: "resolved",
    opened: "5d ago",
    resolution: "Full refund issued to buyer",
    thread: [
      { from: "Buyer", text: "Cleaner never arrived for the scheduled slot." },
      {
        from: "Admin",
        text: "Confirmed with seller — refunded buyer in full.",
      },
    ],
  },
];

export const TABS = [
  { key: "open", label: "Open" },
  { key: "investigating", label: "Investigating" },
  { key: "resolved", label: "Resolved" },
];
