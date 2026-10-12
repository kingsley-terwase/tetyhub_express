// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { Box } from "@mui/material";
import { PageHeader } from "../data";

import { APPLICATIONS } from "./data";

import SellerApprovalsPagePart2 from "./SellerApprovalsPagePart2";
import SellerApprovalsPagePart1 from "./SellerApprovalsPagePart1";

export default function SellerApprovalsPage() {
  const { fg, border, main, bg } = useColor();
  const [tab, setTab] = useState("pending");
  const [query, setQuery] = useState("");
  const [apps, setApps] = useState(APPLICATIONS);

  const counts = useMemo(
    () => ({
      pending: apps.filter((a) => a.status === "pending").length,
      approved: apps.filter((a) => a.status === "approved").length,
      rejected: apps.filter((a) => a.status === "rejected").length,
    }),
    [apps],
  );

  const filtered = apps.filter(
    (a) =>
      a.status === tab &&
      (a.business.toLowerCase().includes(query.toLowerCase()) ||
        a.owner.toLowerCase().includes(query.toLowerCase())),
  );

  const setStatus = (id, status) =>
    setApps((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));

  return (
    <Box>
      <PageHeader
        title="Seller Approvals"
        subtitle="Review new sellers before they can list on TetyHub."
      />

      <SellerApprovalsPagePart1 counts={counts} query={query} setQuery={setQuery} setTab={setTab} tab={tab} />

      <SellerApprovalsPagePart2 border={border} fg={fg} filtered={filtered} main={main} setStatus={setStatus} tab={tab} />
    </Box>
  );
}
