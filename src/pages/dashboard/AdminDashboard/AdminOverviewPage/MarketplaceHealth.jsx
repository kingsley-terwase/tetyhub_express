import { Box, Stack, Typography } from "@mui/material";
import { Meter, Pill } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { rules } from "@/config/platform";
import { typefaces } from "@/lib/theme";
import { SectionCard } from "../data";

// MOCK — replace with real 90-day aggregates when the analytics API is ready.
const ACTUAL = {
  completionRate: 92,
  disputeRate: 4.1,
  repeatBookingRate: 22,
  onPlatformPayments: 97,
  avgRating: 4.7,
  disputeResolutionHours: 61,
};

/** 90-day marketplace health vs. the targets in src/config/platform.js (plan B10). */
export default function MarketplaceHealth() {
  const { fg } = useColor();
  const t = rules.targets;
  const rows = [
    { key: "completionRate", label: "Bookings completed", value: ACTUAL.completionRate, target: t.completionRate, unit: "%", max: 100, higher: true },
    { key: "disputeRate", label: "Dispute rate", value: ACTUAL.disputeRate, target: t.disputeRate, unit: "%", max: 20, higher: false },
    { key: "repeatBookingRate", label: "Repeat bookings", value: ACTUAL.repeatBookingRate, target: t.repeatBookingRate, unit: "%", max: 100, higher: true },
    { key: "onPlatformPayments", label: "Paid on platform", value: ACTUAL.onPlatformPayments, target: t.onPlatformPayments, unit: "%", max: 100, higher: true },
    { key: "avgRating", label: "Average rating", value: ACTUAL.avgRating, target: t.avgRating, unit: "/5", max: 5, higher: true },
    { key: "disputeResolutionHours", label: "Dispute resolution", value: ACTUAL.disputeResolutionHours, target: t.disputeResolutionHours, unit: "h", max: 120, higher: false },
  ];
  const onTrack = rows.filter((r) => (r.higher ? r.value >= r.target : r.value <= r.target)).length;

  return (
    <SectionCard sx={{ mb: 2.5 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
        <Box>
          <Typography sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: 16, color: fg.primary }}>Marketplace health · last 90 days</Typography>
          <Typography sx={{ fontSize: 13, color: fg.tertiary }}>Tick marks show the launch targets</Typography>
        </Box>
        <Pill tone={onTrack === rows.length ? "success" : "warning"}>{onTrack} of {rows.length} on target</Pill>
      </Stack>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(3, 1fr)" }, gap: 3 }}>
        {rows.map((r) => (
          <Box key={r.key}>
            <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mb: 0.75 }}>
              <Typography sx={{ fontSize: 13.5, color: fg.secondary }}>{r.label}</Typography>
              <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 17 }}>{r.value}{r.unit}</Typography>
            </Stack>
            <Meter value={r.value} max={r.max} target={r.target} higherIsBetter={r.higher} />
            <Typography sx={{ mt: 0.5, fontSize: 12, color: fg.tertiary }}>Target {r.higher ? "≥" : "≤"} {r.target}{r.unit}</Typography>
          </Box>
        ))}
      </Box>
    </SectionCard>
  );
}
