// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { DISPUTES } from "./data";

/** State, data and handlers for DisputesResolutionPage. */
export function useDisputesResolutionPage() {
  const { fg, border, main } = useColor();
  const [tab, setTab] = useState("open");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [disputes, setDisputes] = useState(DISPUTES);

  const counts = useMemo(
    () => ({
      open: disputes.filter((d) => d.status === "open").length,
      investigating: disputes.filter((d) => d.status === "investigating")
        .length,
      resolved: disputes.filter((d) => d.status === "resolved").length,
    }),
    [disputes],
  );

  const atRisk = disputes
    .filter((d) => d.status !== "resolved")
    .reduce((s, d) => s + d.amount, 0);

  const filtered = disputes.filter(
    (d) =>
      d.status === tab &&
      (d.order.toLowerCase().includes(query.toLowerCase()) ||
        d.buyer.toLowerCase().includes(query.toLowerCase()) ||
        d.seller.toLowerCase().includes(query.toLowerCase())),
  );

  const resolve = (id, note) => {
    setDisputes((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, status: "resolved", resolution: note } : d,
      ),
    );
    setSelected((prev) =>
      prev && prev.id === id
        ? { ...prev, status: "resolved", resolution: note }
        : prev,
    );
  };

  const statusChipKey = (s) =>
    s === "open" ? "flagged" : s === "investigating" ? "in_review" : "approved";

  return { atRisk, border, counts, fg, filtered, main, query, resolve, selected, setQuery, setSelected, setTab, statusChipKey, tab };
}
