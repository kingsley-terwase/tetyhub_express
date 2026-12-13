import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Box } from "@mui/material";
import { DataTable, Panel } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { palette } from "@/lib/theme";
import { compact, ctr } from "@/services/ads/status";
import { mergeDaily } from "@/Hooks/ads";

export default function Performance({ list }) {
  const { fg, border } = useColor();
  const data = mergeDaily(list);
  const cols = [
    { key: "name", label: "Campaign", render: (c) => <b>{c.name}</b> },
    { key: "i", label: "Views", align: "right", render: (c) => compact(c.stats.impressions) },
    { key: "c", label: "Clicks", align: "right", render: (c) => compact(c.stats.clicks) },
    { key: "r", label: "Click rate", align: "right", render: (c) => `${ctr(c.stats).toFixed(2)}%` },
    { key: "p", label: "Cost per click", align: "right", render: (c) => (c.stats.clicks ? formatNaira(Math.round(c.paid / c.stats.clicks)) : "—") },
  ];
  return (
    <Box sx={{ display: "grid", gap: 2.5 }}>
      <Panel title="Last 14 days" subtitle="Views and clicks across all your campaigns">
        <Box sx={{ height: 280, ml: -1.5 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="adv" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={palette.primary} stopOpacity={0.3} /><stop offset="100%" stopColor={palette.primary} stopOpacity={0} /></linearGradient>
                <linearGradient id="adc" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={palette.accent} stopOpacity={0.4} /><stop offset="100%" stopColor={palette.accent} stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke={border.secondary} />
              <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: fg.tertiary, fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} width={44} tick={{ fill: fg.tertiary, fontSize: 12 }} tickFormatter={compact} />
              <Tooltip />
              <Area isAnimationActive={false} type="monotone" name="Views" dataKey="impressions" stroke={palette.primary} strokeWidth={2.5} fill="url(#adv)" />
              <Area isAnimationActive={false} type="monotone" name="Clicks" dataKey="clicks" stroke={palette.accent} strokeWidth={2.5} fill="url(#adc)" />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </Panel>
      <Panel title="By campaign" padded={false}><DataTable columns={cols} rows={list} /></Panel>
    </Box>
  );
}
