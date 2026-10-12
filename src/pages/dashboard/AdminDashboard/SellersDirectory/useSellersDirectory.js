// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { SELLERS } from "./data";

/** State, data and handlers for SellersDirectory. */
export function useSellersDirectory() {
  const { fg, border, main } = useColor();
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [sellers, setSellers] = useState(SELLERS);
  const [selected, setSelected] = useState(null);

  const counts = useMemo(
    () => ({
      all: sellers.length,
      live: sellers.filter((s) => s.status === "live").length,
      suspended: sellers.filter((s) => s.status === "suspended").length,
    }),
    [sellers],
  );

  const avgRating = (
    sellers.reduce((s, x) => s + x.rating, 0) / sellers.length
  ).toFixed(1);

  const filtered = sellers.filter(
    (s) =>
      (tab === "all" || s.status === tab) &&
      (s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.category.toLowerCase().includes(query.toLowerCase())),
  );

  const toggleStatus = (id) => {
    setSellers((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: s.status === "live" ? "suspended" : "live" }
          : s,
      ),
    );
    setSelected((prev) =>
      prev && prev.id === id
        ? { ...prev, status: prev.status === "live" ? "suspended" : "live" }
        : prev,
    );
  };

  return { avgRating, border, counts, fg, filtered, query, selected, sellers, setQuery, setSelected, setTab, tab, toggleStatus };
}
