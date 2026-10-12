import { Box, Stack, Typography } from "@mui/material";
import { Star24Filled } from "@fluentui/react-icons";
import { Meter, Panel, PanelSkeleton, Pill } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { rules } from "@/config/platform";
import { palette, typefaces } from "@/lib/theme";

function Row({ label, value, suffix = "%", meter, hint }) {
  const { fg } = useColor();
  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mb: 0.75 }}>
        <Typography sx={{ fontSize: 13.5, color: fg.secondary }}>{label}</Typography>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 17, color: fg.primary }}>
          {value}
          {suffix}
        </Typography>
      </Stack>
      {meter}
      {hint && <Typography sx={{ mt: 0.5, fontSize: 12, color: fg.tertiary }}>{hint}</Typography>}
    </Box>
  );
}

export default function Performance({ data, loading }) {
  const { fg } = useColor();
  if (loading) return <PanelSkeleton height={340} />;
  const p = data?.performance;
  if (!p) return null;
  const t = rules.targets;
  const strikeTone = p.strikes === 0 ? "success" : p.strikes >= rules.strikes.suspendAt - 1 ? "danger" : "warning";

  return (
    <Panel title="Your scorecard" subtitle={`Last ${p.windowDays} days · marketplace targets shown as a tick`} sx={{ height: "100%" }}>
      <Stack gap={2.5}>
        <Row label="Jobs completed" value={p.completionRate} meter={<Meter value={p.completionRate} target={t.completionRate} />} hint={`Target ${t.completionRate}%+`} />
        <Row label="Disputes" value={p.disputeRate} meter={<Meter value={p.disputeRate} max={20} target={t.disputeRate} higherIsBetter={false} />} hint={`Keep under ${t.disputeRate}%`} />
        <Row label="Repeat customers" value={p.repeatRate} meter={<Meter value={p.repeatRate} target={t.repeatBookingRate} />} hint={`Target ${t.repeatBookingRate}%+`} />
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ pt: 0.5 }}>
          <Stack direction="row" alignItems="center" gap={0.75}>
            <Star24Filled style={{ fontSize: 18, color: palette.accent }} />
            <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 20 }}>{p.avgRating.toFixed(1)}</Typography>
            <Typography sx={{ fontSize: 13, color: fg.tertiary }}>({p.ratingCount} reviews)</Typography>
          </Stack>
          <Typography sx={{ fontSize: 13, color: fg.secondary }}>Replies in ~{p.responseMinutes} min</Typography>
        </Stack>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography sx={{ fontSize: 13.5, color: fg.secondary }}>Strikes</Typography>
          <Pill tone={strikeTone}>{p.strikes} of {rules.strikes.suspendAt}</Pill>
        </Stack>
      </Stack>
    </Panel>
  );
}
