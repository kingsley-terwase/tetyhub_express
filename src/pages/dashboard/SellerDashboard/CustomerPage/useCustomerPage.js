// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { useState, useMemo } from "react";
import { CUSTOMERS, SEGMENT_TONE } from "./data";

/** State, data and handlers for CustomerPage. */
export function useCustomerPage() {
  const { fg, bg, border, main } = useColor();
  const navigate = useNavigate();
  const [customers, setCustomers] = useState(CUSTOMERS);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [segmentSelect, setSegmentSelect] = useState("all");
  const [addOpen, setAddOpen] = useState(false);
  const [viewing, setViewing] = useState(null);

  const tabs = useMemo(() => {
    const bySeg = customers.reduce(
      (acc, c) => ({ ...acc, [c.segment]: (acc[c.segment] || 0) + 1 }),
      {},
    );
    return [
      { key: "all", label: "All", count: customers.length },
      ...Object.keys(SEGMENT_TONE)
        .map((s) => ({ key: s, label: s.toLowerCase(), count: bySeg[s] || 0 }))
        .filter((t) => t.count > 0),
    ];
  }, [customers]);

  const filtered = customers.filter(
    (c) =>
      (filter === "all" || c.segment === filter) &&
      (segmentSelect === "all" || c.segment === segmentSelect) &&
      c.name.toLowerCase().includes(search.toLowerCase()),
  );

  const goToMessage = (customer) =>
    navigate("/dashboard/seller/messages", { state: { customer } });

  return { addOpen, bg, border, customers, fg, filter, filtered, goToMessage, main, search, segmentSelect, setAddOpen, setCustomers, setFilter, setSearch, setSegmentSelect, setViewing, tabs, viewing };
}
