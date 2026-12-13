import { Bar, BarChart, Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Box, Stack, Typography } from "@mui/material";
import { CursorClick24Regular, Eye24Regular, Hourglass24Regular, Megaphone24Regular, Money24Regular, Pulse24Regular } from "@fluentui/react-icons";
import { Meter, Panel, StatCard } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { palette, typefaces } from "@/lib/theme";
import { compact, ctr, sumStats } from "@/services/ads/status";
import { mergeDaily, useAdPayments, useAdPlacements, useSlotUsage } from "@/Hooks/ads";

const axis = (fg) => ({ tickLine: false, axisLine: false, tick: { fill: fg.tertiary, fontSize: 12 } });

export default function OverviewTab({ list, onReview }) {
  const { fg, border } = useColor();
  const spots = useAdPlacements();
  const used = useSlotUsage();
  const payments = useAdPayments().filter((p) => p.kind === "campaign");
  const revenue = payments.reduce((a, p) => a + p.amount, 0);
  const t = sumStats(list);
  const pending = list.filter((c) => c.status === "pending").length;
  const live = list.filter((c) => c.status === "active").length;
  const byPlacement = spots.filter((p) => !p.houseOnly).map((p) => ({ name: p.name, revenue: list.filter((c) => !c.house && c.placements.includes(p.id)).reduce((a, c) => a + (c.paid / Math.max(1, c.placements.length)), 0) })).filter((r) => r.revenue > 0);
  const top = [...list].filter((c) => c.stats.impressions > 200).sort((a, b) => ctr(b.stats) - ctr(a.stats)).slice(0, 5);

  return (
    <Stack gap={2.5}>
      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr 1fr", lg: "repeat(3, 1fr)", xl: "repeat(6, 1fr)" } }}>
        <StatCard label="Ad revenue" value={formatNaira(revenue, { compact: true })} hint="all time" icon={Money24Regular} tone="success" />
        <StatCard label="Live campaigns" value={live} hint="running now" icon={Megaphone24Regular} />
        <StatCard label="Waiting for review" value={pending} hint={pending ? "tap to review" : "all clear"} icon={Hourglass24Regular} tone="warning" onClick={pending ? onReview : undefined} />
        <StatCard label="Views" value={compact(t.impressions)} hint="all time" icon={Eye24Regular} tone="info" />
        <StatCard label="Clicks" value={compact(t.clicks)} hint="all time" icon={CursorClick24Regular} tone="accent" />
        <StatCard label="Avg click rate" value={`${ctr(t).toFixed(2)}%`} hint="clicks ÷ views" icon={Pulse24Regular} tone="success" />
      </Box>
      <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", lg: "1.5fr 1fr" } }}>
        <Panel title="Views and clicks" subtitle="Last 14 days, all campaigns · updates live">
          <Box sx={{ height: 260, ml: -1.5 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mergeDaily(list)} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs><linearGradient id="av" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={palette.primary} stopOpacity={0.3} /><stop offset="100%" stopColor={palette.primary} stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid vertical={false} stroke={border.secondary} />
                <XAxis dataKey="label" {...axis(fg)} /><YAxis width={44} {...axis(fg)} tickFormatter={compact} /><Tooltip />
                <Area isAnimationActive={false} type="monotone" name="Views" dataKey="impressions" stroke={palette.primary} strokeWidth={2.5} fill="url(#av)" />
                <Area isAnimationActive={false} type="monotone" name="Clicks" dataKey="clicks" stroke={palette.accent} strokeWidth={2.5} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </Box>
        </Panel>
        <Panel title="Revenue by placement" subtitle="Where advertisers spend">
          <Box sx={{ height: 400, ml: -1.5 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byPlacement} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid horizontal={false} stroke={border.secondary} />
                <XAxis type="number" {...axis(fg)} tickFormatter={(v) => formatNaira(v, { compact: true })} />
                <YAxis type="category" dataKey="name" width={120} {...axis(fg)} />
                <Tooltip formatter={(v) => formatNaira(Math.round(v))} /><Bar isAnimationActive={false} dataKey="revenue" name="Revenue" fill={palette.accent} radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </Panel>
      </Box>
      <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" } }}>
        <Panel title="How full is each spot?" subtitle="Paid campaigns booked vs slots available">
          <Stack gap={1.75}>
            {spots.filter((p) => !p.houseOnly).map((p) => (
              <Box key={p.id}>
                <Stack direction="row" justifyContent="space-between" sx={{ fontSize: 13.5, color: fg.primary, mb: 0.5 }}><span>{p.name}</span><b>{used[p.id] ?? 0} / {p.slots}</b></Stack>
                <Meter value={used[p.id] ?? 0} max={p.slots} />
              </Box>
            ))}
          </Stack>
        </Panel>
        <Panel title="Best performing" subtitle="Highest click rate">
          <Stack gap={1.5}>
            {top.map((c, i) => (
              <Stack key={c.id} direction="row" alignItems="center" gap={1.5}>
                <Typography sx={{ width: 22, fontFamily: typefaces.display, fontWeight: 900, color: fg.tertiary }}>{i + 1}</Typography>
                <Box sx={{ flex: 1, minWidth: 0 }}><Typography noWrap sx={{ fontWeight: 700, color: fg.primary }}>{c.name}</Typography><Typography noWrap sx={{ fontSize: 12.5, color: fg.tertiary }}>{c.advertiser.name}</Typography></Box>
                <Typography sx={{ fontWeight: 900, color: palette.success }}>{ctr(c.stats).toFixed(1)}%</Typography>
              </Stack>
            ))}
          </Stack>
        </Panel>
      </Box>
    </Stack>
  );
}
