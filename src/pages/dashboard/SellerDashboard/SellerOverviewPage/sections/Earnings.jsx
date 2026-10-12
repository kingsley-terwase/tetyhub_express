import { useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Box, Stack, Typography } from "@mui/material";
import { PanelSkeleton, Panel, PillTabs } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { formatNaira, rules } from "@/config/platform";
import { palette, radius, typefaces } from "@/lib/theme";

const RANGES = [
  { id: 7, label: "7 days" },
  { id: 30, label: "30 days" },
];

function ChartTooltip({ active, payload, label }) {
  const { bg, fg, border } = useColor();
  if (!active || !payload?.length) return null;
  const gross = payload.find((p) => p.dataKey === "gross")?.value ?? 0;
  const net = payload.find((p) => p.dataKey === "net")?.value ?? 0;
  return (
    <Box sx={{ p: 1.5, borderRadius: radius[4], backgroundColor: bg.raised, border: `1px solid ${border.primary}`, minWidth: 170 }}>
      <Typography sx={{ fontSize: 12, fontWeight: 700, color: fg.tertiary, mb: 0.75 }}>{label}</Typography>
      <Stack direction="row" justifyContent="space-between" gap={2}><Typography sx={{ fontSize: 13, color: fg.secondary }}>Booked</Typography><Typography sx={{ fontSize: 13, fontWeight: 700 }}>{formatNaira(gross)}</Typography></Stack>
      <Stack direction="row" justifyContent="space-between" gap={2}><Typography sx={{ fontSize: 13, color: fg.secondary }}>You earn</Typography><Typography sx={{ fontSize: 13, fontWeight: 700, color: palette.success }}>{formatNaira(net)}</Typography></Stack>
    </Box>
  );
}

export default function Earnings({ data, loading }) {
  const { fg, border } = useColor();
  const [range, setRange] = useState(30);
  const series = useMemo(() => (data?.earnings ?? []).slice(-range), [data, range]);
  const totals = useMemo(() => {
    const gross = series.reduce((a, b) => a + b.gross, 0);
    const net = series.reduce((a, b) => a + b.net, 0);
    return { gross, net, fee: gross - net };
  }, [series]);

  if (loading) return <PanelSkeleton height={380} />;

  return (
    <Panel title="Earnings" subtitle="What buyers booked vs. what lands in your wallet" action={<PillTabs tabs={RANGES} value={range} onChange={setRange} />}>
      <Stack direction="row" gap={{ xs: 2.5, md: 5 }} flexWrap="wrap" sx={{ mb: 2.5 }}>
        <Box>
          <Typography sx={{ fontSize: 12.5, color: fg.tertiary, fontWeight: 600 }}>YOU EARN</Typography>
          <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 30, letterSpacing: "-0.03em", color: palette.success }}>{formatNaira(totals.net)}</Typography>
        </Box>
        <Box>
          <Typography sx={{ fontSize: 12.5, color: fg.tertiary, fontWeight: 600 }}>BOOKED</Typography>
          <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 30, letterSpacing: "-0.03em", color: fg.primary }}>{formatNaira(totals.gross)}</Typography>
        </Box>
        <Box>
          <Typography sx={{ fontSize: 12.5, color: fg.tertiary, fontWeight: 600 }}>COMMISSION ({rules.serviceCommission.default}%)</Typography>
          <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 30, letterSpacing: "-0.03em", color: fg.secondary }}>{formatNaira(totals.fee)}</Typography>
        </Box>
      </Stack>

      <Box sx={{ height: 260, ml: -1.5 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={series} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="earnGross" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={palette.primary} stopOpacity={0.28} />
                <stop offset="100%" stopColor={palette.primary} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="earnNet" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={palette.success} stopOpacity={0.3} />
                <stop offset="100%" stopColor={palette.success} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke={border.secondary} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: fg.tertiary, fontSize: 12 }} interval={range === 7 ? 0 : 4} />
            <YAxis tickLine={false} axisLine={false} width={52} tick={{ fill: fg.tertiary, fontSize: 12 }} tickFormatter={(v) => formatNaira(v, { compact: true })} />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: border.primary }} />
            <Area type="monotone" dataKey="gross" stroke={palette.primary} strokeWidth={2.25} fill="url(#earnGross)" />
            <Area type="monotone" dataKey="net" stroke={palette.success} strokeWidth={2.25} fill="url(#earnNet)" />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </Panel>
  );
}
