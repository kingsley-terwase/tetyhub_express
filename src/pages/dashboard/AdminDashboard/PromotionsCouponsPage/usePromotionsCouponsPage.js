// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { COUPONS } from "./data";

/** State, data and handlers for PromotionsCouponsPage. */
export function usePromotionsCouponsPage() {
  const { fg, border, main } = useColor();
  const [tab, setTab] = useState("live");
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [coupons, setCoupons] = useState(COUPONS);

  const counts = useMemo(
    () => ({
      live: coupons.filter((c) => c.status === "live").length,
      scheduled: coupons.filter((c) => c.status === "scheduled").length,
      expired: coupons.filter((c) => c.status === "expired").length,
    }),
    [coupons],
  );

  const filtered = coupons.filter(
    (c) =>
      c.status === tab && c.code.toLowerCase().includes(query.toLowerCase()),
  );

  const toggleStatus = (id) =>
    setCoupons((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "live" ? "scheduled" : "live" }
          : c,
      ),
    );

  return { border, counts, coupons, fg, filtered, main, query, setQuery, setShowForm, setTab, showForm, tab, toggleStatus };
}
