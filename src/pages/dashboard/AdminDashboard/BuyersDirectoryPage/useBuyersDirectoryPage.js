// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { BUYERS } from "./data";

/** State, data and handlers for BuyersDirectoryPage. */
export function useBuyersDirectoryPage() {
  const { fg, border } = useColor();
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [buyers, setBuyers] = useState(BUYERS);
  const [selected, setSelected] = useState(null);

  const counts = useMemo(
    () => ({
      all: buyers.length,
      active: buyers.filter((b) => b.status === "active").length,
      flagged: buyers.filter((b) => b.status === "flagged").length,
      banned: buyers.filter((b) => b.status === "banned").length,
    }),
    [buyers],
  );

  const totalSpend = buyers.reduce((s, b) => s + b.spent, 0);

  const filtered = buyers.filter(
    (b) =>
      (tab === "all" || b.status === tab) &&
      (b.name.toLowerCase().includes(query.toLowerCase()) ||
        b.email.toLowerCase().includes(query.toLowerCase())),
  );

  const setStatus = (id, status) => {
    setBuyers((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    setSelected((prev) =>
      prev && prev.id === id ? { ...prev, status } : prev,
    );
  };

  return { border, buyers, counts, fg, filtered, query, selected, setQuery, setSelected, setStatus, setTab, tab, totalSpend };
}
