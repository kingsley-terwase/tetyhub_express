// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { Box } from "@mui/material";

import { ORDERS } from "./data";

import Order from "./Order";
import AdminOrdersPagePart2 from "./AdminOrdersPagePart2";
import AdminOrdersPagePart1 from "./AdminOrdersPagePart1";
import ExportCsv from "./ExportCsv";

export default function AdminOrdersPage() {
  const { fg, border, main } = useColor();
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");

  const gmv = useMemo(() => ORDERS.reduce((s, o) => s + o.amount, 0), []);
  const disputes = ORDERS.filter((o) => o.status === "disputed").length;
  const avg = Math.round(gmv / ORDERS.length);

  const filtered = ORDERS.filter(
    (o) =>
      (tab === "all" || o.status === tab) &&
      (o.customer.toLowerCase().includes(query.toLowerCase()) ||
        o.seller.toLowerCase().includes(query.toLowerCase()) ||
        o.id.toLowerCase().includes(query.toLowerCase())),
  );

  return (
    <Box>
      <ExportCsv border={border} fg={fg} />

      <AdminOrdersPagePart1 avg={avg} border={border} disputes={disputes} fg={fg} gmv={gmv} />

      <AdminOrdersPagePart2 query={query} setQuery={setQuery} setTab={setTab} tab={tab} />

      <Order border={border} fg={fg} filtered={filtered} />
    </Box>
  );
}
