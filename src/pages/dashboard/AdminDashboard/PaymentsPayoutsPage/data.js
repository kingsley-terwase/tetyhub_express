// @ts-nocheck
export const TRANSACTIONS = [
  {
    id: "tx1",
    type: "Payment",
    order: "TH-402911",
    party: "Amaka Obi",
    amount: 16500,
    status: "completed",
    date: "6 Aug 2026",
  },
  {
    id: "tx2",
    type: "Platform fee",
    order: "TH-402911",
    party: "TetyHub",
    amount: 248,
    status: "completed",
    date: "6 Aug 2026",
  },
  {
    id: "tx3",
    type: "Refund",
    order: "TH-402760",
    party: "Grace Effiong",
    amount: -18000,
    status: "completed",
    date: "5 Aug 2026",
  },
  {
    id: "tx4",
    type: "Payment",
    order: "TH-402909",
    party: "Chiamaka Nwosu",
    amount: 8000,
    status: "pending",
    date: "5 Aug 2026",
  },
  {
    id: "tx5",
    type: "Payout",
    order: "—",
    party: "Studio Nine",
    amount: -382000,
    status: "failed",
    date: "4 Aug 2026",
  },
];

export const BATCHES = [
  {
    id: "pb1",
    date: "1 Aug 2026",
    sellers: 34,
    total: 1820000,
    status: "completed",
  },
  {
    id: "pb2",
    date: "25 Jul 2026",
    sellers: 29,
    total: 1544000,
    status: "completed",
  },
  {
    id: "pb3",
    date: "8 Aug 2026",
    sellers: 41,
    total: 2210000,
    status: "pending",
  },
  {
    id: "pb4",
    date: "18 Jul 2026",
    sellers: 3,
    total: 96000,
    status: "failed",
  },
];

export const TABS = [
  { key: "transactions", label: "Transactions" },
  { key: "payouts", label: "Payout batches" },
];
