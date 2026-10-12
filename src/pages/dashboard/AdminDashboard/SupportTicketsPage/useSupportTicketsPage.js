// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { TICKETS } from "./data";

/** State, data and handlers for SupportTicketsPage. */
export function useSupportTicketsPage() {
  const { fg, border, main } = useColor();
  const [tab, setTab] = useState("open");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [tickets, setTickets] = useState(TICKETS);

  const counts = useMemo(
    () => ({
      open: tickets.filter((t) => t.status === "open").length,
      pending: tickets.filter((t) => t.status === "pending").length,
      resolved: tickets.filter((t) => t.status === "resolved").length,
    }),
    [tickets],
  );

  const filtered = tickets.filter(
    (t) =>
      t.status === tab &&
      (t.subject.toLowerCase().includes(query.toLowerCase()) ||
        t.requester.toLowerCase().includes(query.toLowerCase())),
  );

  const claim = (id) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: "pending", assigned: "You" } : t,
      ),
    );
    setSelected((prev) =>
      prev && prev.id === id
        ? { ...prev, status: "pending", assigned: "You" }
        : prev,
    );
  };
  const resolve = (id) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "resolved" } : t)),
    );
    setSelected((prev) =>
      prev && prev.id === id ? { ...prev, status: "resolved" } : prev,
    );
  };

  const statusChipKey = (s) =>
    s === "open" ? "pending" : s === "pending" ? "in_review" : "approved";

  return { border, claim, counts, fg, filtered, main, query, resolve, selected, setQuery, setSelected, setTab, statusChipKey, tab };
}
