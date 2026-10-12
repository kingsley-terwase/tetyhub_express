// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState } from "react";
import { Box } from "@mui/material";

import { TRANSACTIONS, BATCHES } from "./data";
import Batch from "./Batch";
import PaymentsPayoutsPagePart2 from "./PaymentsPayoutsPagePart2";
import PaymentsPayoutsPagePart1 from "./PaymentsPayoutsPagePart1";
import ExportLedger from "./ExportLedger";

export default function PaymentsPayoutsPage() {
  const { fg, border, main } = useColor();
  const [tab, setTab] = useState("transactions");
  const [query, setQuery] = useState("");

  const totalRevenue = TRANSACTIONS.filter(
    (t) => t.type === "Platform fee",
  ).reduce((s, t) => s + t.amount, 0);
  const pendingPayouts = BATCHES.filter((b) => b.status === "pending").reduce(
    (s, b) => s + b.total,
    0,
  );
  const failedCount =
    TRANSACTIONS.filter((t) => t.status === "failed").length +
    BATCHES.filter((b) => b.status === "failed").length;

  const filteredTx = TRANSACTIONS.filter(
    (t) =>
      t.order.toLowerCase().includes(query.toLowerCase()) ||
      t.party.toLowerCase().includes(query.toLowerCase()) ||
      t.type.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <Box>
      <ExportLedger border={border} fg={fg} />

      <PaymentsPayoutsPagePart1 failedCount={failedCount} pendingPayouts={pendingPayouts} totalRevenue={totalRevenue} />

      <PaymentsPayoutsPagePart2 query={query} setQuery={setQuery} setTab={setTab} tab={tab} />

      <Batch border={border} fg={fg} filteredTx={filteredTx} main={main} tab={tab} />
    </Box>
  );
}
