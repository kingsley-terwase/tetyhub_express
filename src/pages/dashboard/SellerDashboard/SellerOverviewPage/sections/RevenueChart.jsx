import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Box, Typography } from "@mui/material";
import { EmptyState, Panel } from "@/components/dashboard";
import { Bone } from "@/components/skeletons";
import { Money24Filled } from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { palette, typefaces } from "@/lib/theme";

/** Revenue over time — GET /vendor/dashboard/revenue-chart. */
export default function RevenueChart({ series = [], loading }) {
  const { fg, border } = useColor();
  const total = series.reduce((a, p) => a + p.gross, 0);
  return (
    <Panel title="Revenue" subtitle="Sales over time">
      {loading ? <Bone h={260} r={12} /> : series.length === 0 ? <EmptyState icon={Money24Filled} title="No sales yet" body="Your revenue chart appears after your first sale." /> : (
        <>
          <Typography sx={{ mb: 2, fontFamily: typefaces.display, fontWeight: 900, fontSize: 30, color: fg.primary }}>{formatNaira(total)}</Typography>
          <Box sx={{ height: 260, ml: -1.5 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={series} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs><linearGradient id="rev" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={palette.primary} stopOpacity={0.3} /><stop offset="100%" stopColor={palette.primary} stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid vertical={false} stroke={border.secondary} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: fg.tertiary, fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} width={52} tick={{ fill: fg.tertiary, fontSize: 12 }} tickFormatter={(v) => formatNaira(v, { compact: true })} />
                <Tooltip formatter={(v) => formatNaira(v)} />
                <Area type="monotone" dataKey="gross" stroke={palette.primary} strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </Box>
        </>
      )}
    </Panel>
  );
}
