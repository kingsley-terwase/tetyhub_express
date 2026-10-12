// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useMemo } from "react";
import { Box } from "@mui/material";
import { PageHeader } from "../data";

import { LOG } from "./data";
import AdminActivityLogPagePart3 from "./AdminActivityLogPagePart3";
import AdminActivityLogPagePart2 from "./AdminActivityLogPagePart2";
import AdminActivityLogPagePart1 from "./AdminActivityLogPagePart1";

export default function AdminActivityLogPage() {
  const { fg, border } = useColor();
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");

  const admins = useMemo(() => [...new Set(LOG.map((l) => l.admin))], []);

  const filtered = LOG.filter(
    (l) =>
      (tab === "all" || l.type === tab) &&
      (l.admin.toLowerCase().includes(query.toLowerCase()) ||
        l.action.toLowerCase().includes(query.toLowerCase()) ||
        l.target.toLowerCase().includes(query.toLowerCase())),
  );

  return (
    <Box>
      <PageHeader
        title="Activity Log"
        subtitle="An audit trail of every action taken by your admin team."
      />

      <AdminActivityLogPagePart1 admins={admins} />

      <AdminActivityLogPagePart2 query={query} setQuery={setQuery} setTab={setTab} tab={tab} />

      <AdminActivityLogPagePart3 border={border} fg={fg} filtered={filtered} />
    </Box>
  );
}
