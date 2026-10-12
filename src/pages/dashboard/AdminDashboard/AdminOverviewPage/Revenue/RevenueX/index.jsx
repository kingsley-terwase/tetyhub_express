// @ts-nocheck
import { SectionCard, money } from "../../../data";
import { Stack, Typography, Box } from "@mui/material";
import { typefaces } from "@/lib/theme";
import { ResponsiveContainer, AreaChart, CartesianGrid, XAxis, Tooltip, Area } from "recharts";
import { REVENUE_SERIES } from "../../data";

export default function RevenueX({ bg, border, fg, main, weekTotal }) {
  return (
    <SectionCard sx={{ flex: { lg: "1 1 62%" }, minWidth: 0 }}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 2 }}
      >
        <Stack gap={0.2}>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontWeight: 800,
              fontSize: 15,
              color: fg.primary,
            }}
          >
            Revenue
          </Typography>
          <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
            Gross merchandise value, platform-wide
          </Typography>
        </Stack>
        <Typography
          sx={{
            fontFamily: typefaces.display,
            fontWeight: 700,
            fontSize: 18,
            color: fg.primary,
          }}
        >
          {money(weekTotal)}
        </Typography>
      </Stack>
      <Box sx={{ height: { xs: 180, sm: 220 }, mx: -1 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={REVENUE_SERIES}
            margin={{ top: 4, right: 8, left: 8, bottom: 0 }}
          >
            <defs>
              <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={main.primary}
                  stopOpacity={0.35}
                />
                <stop
                  offset="100%"
                  stopColor={main.primary}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              stroke={border.primary}
              strokeDasharray="3 4"
            />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: fg.tertiary, fontSize: 11 }}
            />
            <Tooltip
              cursor={{ stroke: border.primary }}
              contentStyle={{
                background: bg.primary,
                border: `1px solid ${border.primary}`,
                borderRadius: 8,
                fontSize: 12,
              }}
              labelStyle={{ color: fg.secondary }}
              formatter={(v) => [money(v), "Revenue"]}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke={main.primary}
              strokeWidth={2.4}
              fill="url(#revFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </SectionCard>
  );
}
