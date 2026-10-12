// @ts-nocheck
import { palette } from "@/lib/theme";

export const CATEGORY_PERF = [
  { name: "Home services", value: 4820000 },
  { name: "Electronics", value: 3960000 },
  { name: "Design", value: 3110000 },
  { name: "Vehicles", value: 2740000 },
  { name: "Fashion", value: 1580000 },
  { name: "Short-lets", value: 1240000 },
];

export const LEADERBOARD = [
  { rank: 1, name: "Studio Nine", revenue: 4310000, orders: 96 },
  { rank: 2, name: "TechDeals NG", revenue: 3200000, orders: 210 },
  { rank: 3, name: "UrbanStay", revenue: 2870000, orders: 61 },
  { rank: 4, name: "SparkleCo", revenue: 2120000, orders: 214 },
  { rank: 5, name: "FixIt Pros", revenue: 1890000, orders: 331 },
];

export const RANGE_TABS = [
  { key: "7d", label: "7 days" },
  { key: "30d", label: "30 days" },
  { key: "90d", label: "90 days" },
];

export const RANK_COLOR = [palette.warning, "#C0C0C0", "#CD7F32"];
