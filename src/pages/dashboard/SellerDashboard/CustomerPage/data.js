// @ts-nocheck
export const COUNTRY_FLAG = {
  USA: "🇺🇸",
  Egypt: "🇪🇬",
  UK: "🇬🇧",
  AUS: "🇦🇺",
  Spain: "🇪🇸",
  Nigeria: "🇳🇬",
};

export const CUSTOMERS = [
  {
    id: "c1",
    name: "Sarah Johnson",
    email: "sarah@email.com",
    country: "USA",
    orders: 24,
    spent: 4280,
    tier: "Gold",
    segment: "Vip",
    recentOrders: [
      { id: 1, item: "Deep window cleaning", date: "3 Aug", total: 12000 },
    ],
  },
  {
    id: "c2",
    name: "Ahmed Hassan",
    email: "ahmed@email.com",
    country: "Egypt",
    orders: 3,
    spent: 210,
    tier: "Bronze",
    segment: "New",
    recentOrders: [],
  },
  {
    id: "c3",
    name: "Juliet Romeo",
    email: "juliet@email.com",
    country: "UK",
    orders: 18,
    spent: 3120,
    tier: "Silver",
    segment: "Returning",
    recentOrders: [
      { id: 2, item: "Oven deep clean", date: "1 Aug", total: 4500 },
    ],
  },
  {
    id: "c4",
    name: "Peter Pan",
    email: "peter@email.com",
    country: "AUS",
    orders: 1,
    spent: 45,
    tier: "Bronze",
    segment: "At risk",
    recentOrders: [],
  },
  {
    id: "c5",
    name: "Maria Garcia",
    email: "maria@email.com",
    country: "Spain",
    orders: 41,
    spent: 9100,
    tier: "Platinum",
    segment: "Vip",
    recentOrders: [
      { id: 3, item: "Logo design", date: "30 Jul", total: 45000 },
    ],
  },
];

export const TIER_TONE = {
  Gold: "warning",
  Bronze: "warning",
  Silver: "neutral",
  Platinum: "brand",
};

export const SEGMENT_TONE = {
  Vip: "brand",
  New: "info",
  Returning: "success",
  "At risk": "warning",
  Lapsed: "neutral",
};
