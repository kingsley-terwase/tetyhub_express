// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate, useLocation } from "react-router-dom";
import { useMemo } from "react";

/** State, data and handlers for OrderConfirmedPage. */
export function useOrderConfirmedPage() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();
  const location = useLocation();

  // Falls back to a placeholder so this page still renders on a direct visit.
  const state = location.state || {};
  const orderId = state.orderId || "TH-482913";
  const total = state.total ?? 61500;
  const items = state.items || [
    {
      id: "c1",
      title: "Deep home window cleaning (up to 3 rooms)",
      sellerName: "SparkleCo",
      qty: 1,
      price: 12000,
    },
    {
      id: "c3",
      title: "Logo & brand identity design",
      sellerName: "Studio Nine",
      qty: 1,
      price: 45000,
    },
  ];
  const schedule = state.schedule || { date: "4 Aug 2026", time: "10:00 AM" };
  const contact = state.contact || { email: "you@email.com" };

  const itemCount = useMemo(
    () => items.reduce((n, it) => n + (it.qty || 1), 0),
    [items],
  );

  return { bg, border, contact, fg, itemCount, items, main, navigate, orderId, schedule, total };
}
