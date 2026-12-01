import { Box, Stack, Typography } from "@mui/material";
import { Checkmark16Filled } from "@fluentui/react-icons";
import { Pill } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { formatMoney } from "@/lib/format";
import { statusLabel } from "@/lib/statusTone";
import { radius, palette } from "@/lib/theme";

const perks = (p) => [
  `${p.commissionPercent}% commission per sale`,
  `${p.activeServices} active services`,
  `${p.packagesPerService} package${p.packagesPerService === 1 ? "" : "s"} per service`,
  `${p.portfolioImages} portfolio images`,
  p.promotedSlotsPerMonth ? `${p.promotedSlotsPerMonth} promoted slot / month` : null,
  `${statusLabel(p.analytics === "none" ? "No analytics" : `${p.analytics} analytics`)}`,
  `${statusLabel(p.support)} support`,
].filter(Boolean);

/** One plan in the comparison. `action` is the button area; `current` highlights the active plan. */
export default function PlanCard({ plan, current, action }) {
  const { fg, bg, border } = useColor();
  return (
    <Box sx={{ p: 3, borderRadius: radius[8], border: `2px solid ${current ? palette.primary : border.primary}`, backgroundColor: bg.tertiary, display: "flex", flexDirection: "column", gap: 2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center"><Typography sx={{ fontWeight: 800, fontSize: 20, color: fg.primary }}>{statusLabel(String(plan.plan).toLowerCase())}</Typography>{current && <Pill tone="primary" dot>Current plan</Pill>}</Stack>
      <Typography sx={{ fontSize: 34, fontWeight: 800, color: fg.primary }}>{formatMoney(plan.priceNaira)}<Typography component="span" sx={{ fontSize: 14, color: fg.tertiary, fontWeight: 600 }}> / month</Typography></Typography>
      <Stack gap={1}>{perks(plan).map((t) => <Stack key={t} direction="row" gap={1} alignItems="center"><Checkmark16Filled style={{ color: palette.success, flexShrink: 0 }} /><Typography sx={{ fontSize: 14, color: fg.secondary }}>{t}</Typography></Stack>)}</Stack>
      {action && <Box sx={{ mt: "auto", pt: 1 }}>{action}</Box>}
    </Box>
  );
}
