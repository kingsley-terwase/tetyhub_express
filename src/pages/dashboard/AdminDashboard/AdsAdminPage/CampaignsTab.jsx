import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Checkmark20Regular, Eye20Regular } from "@fluentui/react-icons";
import { ActionButton, DataTable, EmptyState, Panel, PillTabs } from "@/components/dashboard";
import Swatch from "@/components/ads/AdCreative/Swatch";
import CampaignStatusPill from "@/components/ads/StatusPill";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { formatDate } from "@/lib/format";
import { notification } from "@/lib/notification";
import { compact, ctr } from "@/services/ads/status";
import { useAdActions } from "@/Hooks/ads";
import ReviewModal from "./ReviewModal";

const TABS = [["all", "All"], ["pending", "In review"], ["active", "Live"], ["scheduled", "Scheduled"], ["paused", "Paused"], ["rejected", "Rejected"], ["ended", "Ended"]];

export default function CampaignsTab({ list, initial = "all" }) {
  const { fg } = useColor();
  const { setApproval } = useAdActions();
  const [tab, setTab] = useState(initial);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null);
  const rows = list.filter((c) => c.status !== "cancelled" && (tab === "all" || c.status === tab) && `${c.name} ${c.advertiser.name}`.toLowerCase().includes(q.toLowerCase()));
  const count = (id) => list.filter((c) => c.status !== "cancelled" && (id === "all" || c.status === id)).length;

  const cols = [
    { key: "name", label: "Campaign", render: (c) => (
      <Stack direction="row" gap={1.5} alignItems="center" sx={{ minWidth: 220 }}>
        <Swatch creative={c.creative} />
        <Box sx={{ minWidth: 0 }}><Typography noWrap sx={{ fontWeight: 800, fontSize: 14, color: fg.primary }}>{c.name}</Typography><Typography noWrap sx={{ fontSize: 12.5, color: fg.tertiary }}>{c.house ? "TetyHub (house)" : c.advertiser.name} · {c.placements.length} spot{c.placements.length === 1 ? "" : "s"}</Typography></Box>
      </Stack>) },
    { key: "d", label: "Runs", render: (c) => <span style={{ whiteSpace: "nowrap" }}>{formatDate(c.startsAt, { day: "numeric", month: "short" })} to {formatDate(c.endsAt, { day: "numeric", month: "short" })}</span> },
    { key: "paid", label: "Paid", align: "right", render: (c) => (c.house ? "Free" : formatNaira(c.paid)) },
    { key: "perf", label: "Views · CTR", align: "right", render: (c) => `${compact(c.stats.impressions)} · ${ctr(c.stats).toFixed(1)}%` },
    { key: "s", label: "Status", render: (c) => <CampaignStatusPill status={c.status} /> },
    { key: "a", label: "", align: "right", render: (c) => (
      <Stack direction="row" gap={0.75} justifyContent="flex-end" onClick={(e) => e.stopPropagation()}>
        {c.status === "pending" && <ActionButton size="sm" icon={Checkmark20Regular} onClick={() => { setApproval(c.id, "approved"); notification.success(`“${c.name}” approved and live`); }}>Approve</ActionButton>}
        <ActionButton size="sm" variant="outline" icon={Eye20Regular} onClick={() => setOpen(c)}>Review</ActionButton>
      </Stack>) },
  ];

  return (
    <Stack gap={2}>
      <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" gap={1.5}>
        <PillTabs value={tab} onChange={setTab} tabs={TABS.map(([id, label]) => ({ id, label, count: count(id) }))} />
        <Box component="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search campaigns or advertisers" aria-label="Search campaigns" sx={{ px: 1.75, py: 1, minWidth: { md: 280 }, borderRadius: "10px", border: "1px solid", borderColor: "divider", background: "transparent", color: fg.primary, fontFamily: "inherit", fontSize: 14, outline: 0 }} />
      </Stack>
      <Panel padded={false}><DataTable columns={cols} rows={rows} onRowClick={setOpen} empty={<EmptyState title="Nothing here" body="No campaigns match this filter." />} /></Panel>
      {open && <ReviewModal key={open.id} campaign={list.find((c) => c.id === open.id) ?? open} onClose={() => setOpen(null)} />}
    </Stack>
  );
}
