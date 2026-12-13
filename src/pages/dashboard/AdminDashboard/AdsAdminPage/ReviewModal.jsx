import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Checkmark20Filled, Warning20Filled } from "@fluentui/react-icons";
import ModalLayout from "@/layouts/ModalLayout";
import { ActionButton, FieldInput, InfoList, Pill } from "@/components/dashboard";
import { AdCreative } from "@/components/ads";
import CampaignStatusPill from "@/components/ads/StatusPill";
import ModalView from "@/components/ads/CampaignModal/ModalView";
import Scaled from "@/components/ads/SitePreview/Scaled";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { formatDate, formatDateTime } from "@/lib/format";
import { palette } from "@/lib/theme";
import { FORMATS } from "@/services/ads/placements";
import { policyIssues } from "@/services/ads/status";
import { useAdActions, useAdPlacements, useAdSettings } from "@/Hooks/ads";

const REASONS = ["Misleading or unverifiable claims", "Restricted product or service", "Low-quality or unreadable creative", "Wrong destination link"];

export default function ReviewModal({ campaign: c, onClose }) {
  const { fg, border } = useColor();
  const { banned } = useAdSettings();
  const spots = useAdPlacements();
  const { setApproval, togglePause } = useAdActions();
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState(REASONS[0]);
  const [note, setNote] = useState("");
  if (!c) return null;
  const issues = policyIssues(c.creative, banned);
  const mine = c.placements.map((id) => spots.find((p) => p.id === id)).filter(Boolean);
  const act = (fn) => { fn(); setRejecting(false); onClose(); };
  const info = [["Advertiser", c.house ? "TetyHub (house)" : c.advertiser.name], ["Runs", `${formatDate(c.startsAt)} to ${formatDate(c.endsAt)}`], ["Paid", c.house ? "Free" : formatNaira(c.paid)], ["Submitted", formatDateTime(c.createdAt)]];

  return (
    <ModalLayout open onClose={onClose} round={8} width={{ xs: "96%", md: "920px" }} py={4} px={5} title={c.name} caption={`${c.advertiser.name} · review the ad exactly as shoppers will see it`}
      actionSlot={rejecting ? (<><ActionButton variant="outline" onClick={() => setRejecting(false)}>Back</ActionButton><ActionButton variant="danger" onClick={() => act(() => setApproval(c.id, "rejected", note.trim() ? `${reason}. ${note.trim()}` : reason))}>Reject and notify seller</ActionButton></>) : (
        <>
          <ActionButton variant="outline" onClick={onClose}>Close</ActionButton>
          {["active", "paused"].includes(c.status) && <ActionButton variant="outline" onClick={() => act(() => togglePause(c.id))}>{c.paused ? "Resume" : "Pause"}</ActionButton>}
          {c.approval === "pending" && <ActionButton variant="danger" onClick={() => setRejecting(true)}>Reject</ActionButton>}
          {c.approval !== "approved" && <ActionButton onClick={() => act(() => setApproval(c.id, "approved"))}>Approve and publish</ActionButton>}
        </>
      )}>
      {rejecting ? (
        <Stack gap={2}>
          <Typography sx={{ fontSize: 14, color: fg.secondary }}>The seller sees this reason and is refunded to their ad credits.</Typography>
          <Stack gap={1}>{REASONS.map((r) => <Box key={r} component="label" sx={{ display: "flex", gap: 1, alignItems: "center", cursor: "pointer", fontSize: 14.5, color: fg.primary }}><input type="radio" checked={reason === r} onChange={() => setReason(r)} />{r}</Box>)}</Stack>
          <FieldInput label="Add a note (optional)" multiline rows={3} value={note} onChange={setNote} placeholder="Tell them what to change" />
        </Stack>
      ) : (
        <Stack gap={2.5}>
          <Stack direction="row" gap={1} alignItems="center" flexWrap="wrap"><CampaignStatusPill status={c.status} />{mine.map((p) => <Pill key={p.id} tone="primary">{p.name}</Pill>)}</Stack>
          <Box sx={{ p: 1.5, borderRadius: "12px", border: `1px solid ${issues.length ? "rgba(217,119,6,.4)" : "rgba(22,163,74,.35)"}`, backgroundColor: issues.length ? "rgba(217,119,6,.08)" : "rgba(22,163,74,.07)" }}>
            <Stack direction="row" gap={1} alignItems="center" sx={{ fontWeight: 800, fontSize: 14, color: fg.primary }}>{issues.length ? <Warning20Filled style={{ color: palette.warning }} /> : <Checkmark20Filled style={{ color: palette.success }} />}{issues.length ? "Policy check found issues" : "Policy check passed"}</Stack>
            {issues.map((i) => <Typography key={i} sx={{ fontSize: 13.5, color: fg.secondary, mt: 0.5 }}>{i}</Typography>)}
          </Box>
          <InfoList items={info.map(([label, value]) => ({ label, value }))} />
          {mine.map((p) => (
            <Box key={p.id}>
              <Typography sx={{ mb: 0.75, fontSize: 13, fontWeight: 700, color: fg.secondary }}>{p.name} · {FORMATS[p.format].label}</Typography>
              <Box sx={{ maxWidth: p.format === "rectangle" ? 320 : p.format === "card" ? 280 : "100%", border: `1px solid ${border.secondary}`, borderRadius: "18px" }}>
                {p.format === "modal" ? <Scaled baseWidth={960}><ModalView campaign={c} inline onClose={() => {}} onCta={() => {}} /></Scaled> : <AdCreative creative={c.creative} advertiser={c.advertiser} format={p.format} />}
              </Box>
            </Box>
          ))}
          {c.history.length > 0 && <Box><Typography sx={{ mb: 0.75, fontSize: 13, fontWeight: 700, color: fg.secondary }}>History</Typography>{[...c.history].reverse().map((h, i) => <Typography key={i} sx={{ fontSize: 13, color: fg.tertiary }}>{formatDateTime(h.at)} · {h.note}</Typography>)}</Box>}
        </Stack>
      )}
    </ModalLayout>
  );
}
