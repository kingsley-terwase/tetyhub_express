import { Box, Stack, Typography } from "@mui/material";
import { Eye20Regular, Pause20Regular, Play20Regular, Edit20Regular, Dismiss20Regular } from "@fluentui/react-icons";
import { ActionButton, Pill } from "@/components/dashboard";
import { AdCreative } from "@/components/ads";
import CampaignStatusPill from "@/components/ads/StatusPill";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { formatDate } from "@/lib/format";
import { radius, typefaces } from "@/lib/theme";
import { compact, ctr } from "@/services/ads/status";

const Stat = ({ k, v }) => { const { fg } = useColor(); return <Box><Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 18, color: fg.primary }}>{v}</Typography><Typography sx={{ fontSize: 12, color: fg.tertiary }}>{k}</Typography></Box>; };

export default function CampaignCard({ c, spots, onPreview, onPause, onEdit, onCancel }) {
  const { bg, fg, border } = useColor();
  const onlyStrip = c.placements.every((id) => spots.find((p) => p.id === id)?.format === "strip");
  const canPause = ["active", "paused", "scheduled"].includes(c.status);
  const canEdit = ["pending", "rejected"].includes(c.status);
  const canCancel = ["pending", "scheduled", "active", "paused"].includes(c.status);
  return (
    <Box sx={{ display: "grid", gap: 2.5, p: 2, borderRadius: radius[8], backgroundColor: bg.tertiary, border: `1px solid ${border.primary}`, gridTemplateColumns: { xs: "1fr", md: "300px 1fr" }, alignItems: "center" }}>
      <AdCreative creative={c.creative} advertiser={c.advertiser} format={onlyStrip ? "strip" : "rectangle"} />
      <Stack gap={1.25} sx={{ minWidth: 0 }}>
        <Stack direction="row" alignItems="center" gap={1.25} flexWrap="wrap">
          <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 18, color: fg.primary }}>{c.name}</Typography>
          <CampaignStatusPill status={c.status} />
        </Stack>
        <Typography sx={{ fontSize: 13.5, color: fg.secondary }}>{formatDate(c.startsAt)} to {formatDate(c.endsAt)} · Paid {formatNaira(c.paid)}</Typography>
        <Stack direction="row" gap={0.75} flexWrap="wrap">{c.placements.map((id) => <Pill key={id} tone="primary">{spots.find((p) => p.id === id)?.name ?? id}</Pill>)}</Stack>
        {c.status === "rejected" && <Box sx={{ p: 1.25, borderRadius: "10px", fontSize: 13.5, color: fg.primary, backgroundColor: "rgba(220,38,38,.08)", border: "1px solid rgba(220,38,38,.28)" }}><b>Why it was rejected:</b> {c.rejectReason}</Box>}
        <Stack direction="row" gap={4} sx={{ mt: 0.5 }}><Stat k="Views" v={compact(c.stats.impressions)} /><Stat k="Clicks" v={compact(c.stats.clicks)} /><Stat k="Click rate" v={`${ctr(c.stats).toFixed(1)}%`} /></Stack>
        <Stack direction="row" gap={1} flexWrap="wrap" sx={{ mt: 0.5 }}>
          <ActionButton size="sm" variant="outline" icon={Eye20Regular} onClick={onPreview}>Preview</ActionButton>
          {canEdit && <ActionButton size="sm" variant="accent" icon={Edit20Regular} onClick={onEdit}>{c.status === "rejected" ? "Edit and resubmit" : "Edit"}</ActionButton>}
          {canPause && <ActionButton size="sm" variant="outline" icon={c.paused ? Play20Regular : Pause20Regular} onClick={onPause}>{c.paused ? "Resume" : "Pause"}</ActionButton>}
          {canCancel && <ActionButton size="sm" variant="danger" icon={Dismiss20Regular} onClick={onCancel}>Cancel</ActionButton>}
        </Stack>
      </Stack>
    </Box>
  );
}
