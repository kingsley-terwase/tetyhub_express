// @ts-nocheck
import { Stack, Typography, Box } from "@mui/material";
import { SectionCard, money } from "../../data";
import { typefaces, palette } from "@/lib/theme";
import { ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Bar } from "recharts";
import { CATEGORY_PERF, LEADERBOARD, RANK_COLOR } from "../data";
import { Trophy24Filled } from "@fluentui/react-icons";

export default function RevenueByCategory({ bg, border, fg, main }) {
  return (
    <Stack direction={{ xs: "column", lg: "row" }} gap={1.6}>
      <SectionCard sx={{ flex: "1 1 58%", minWidth: 0 }}>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontWeight: 800,
            fontSize: 15,
            color: fg.primary,
            mb: 0.3,
          }}
        >
          Revenue by category
        </Typography>
        <Typography sx={{ fontSize: 11.5, color: fg.tertiary, mb: 2 }}>
          Which categories are driving the most GMV
        </Typography>
        <Box sx={{ height: { xs: 240, sm: 280 }, mx: -1 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={CATEGORY_PERF}
              layout="vertical"
              margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
            >
              <CartesianGrid
                horizontal={false}
                stroke={border.primary}
                strokeDasharray="3 4"
              />
              <XAxis type="number" hide />
              <YAxis
                dataKey="name"
                type="category"
                width={100}
                axisLine={false}
                tickLine={false}
                tick={{ fill: fg.tertiary, fontSize: 11 }}
              />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,0.03)" }}
                contentStyle={{
                  background: bg.primary,
                  border: `1px solid ${border.primary}`,
                  borderRadius: 8,
                  fontSize: 12,
                }}
                labelStyle={{ color: fg.secondary }}
                formatter={(v) => [money(v), "Revenue"]}
              />
              <Bar
                dataKey="value"
                radius={[0, 6, 6, 0]}
                fill={main.primary}
                barSize={16}
              />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </SectionCard>
    
      <SectionCard sx={{ flex: "1 1 42%", minWidth: 0 }} noPadding>
        <Stack
          direction="row"
          alignItems="center"
          gap={1}
          sx={{ px: { xs: 1.75, sm: 2.4 }, py: 2 }}
        >
          <Trophy24Filled style={{ fontSize: 17, color: palette.warning }} />
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontWeight: 800,
              fontSize: 15,
              color: fg.primary,
            }}
          >
            Top sellers
          </Typography>
        </Stack>
        <Stack>
          {LEADERBOARD.map((s) => (
            <Stack
              key={s.rank}
              direction="row"
              alignItems="center"
              gap={1.4}
              sx={{
                px: { xs: 1.75, sm: 2.4 },
                py: 1.3,
                borderTop: `1px solid ${border.primary}`,
              }}
            >
              <Box
                sx={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 700,
                  flexShrink: 0,
                  color: s.rank <= 3 ? "#141414" : fg.tertiary,
                  backgroundColor:
                    s.rank <= 3 ? RANK_COLOR[s.rank - 1] : "transparent",
                  border:
                    s.rank <= 3 ? "none" : `1px solid ${border.primary}`,
                }}
              >
                {s.rank}
              </Box>
              <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
                <Typography
                  sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}
                  noWrap
                >
                  {s.name}
                </Typography>
                <Typography sx={{ fontSize: 11, color: fg.tertiary }}>
                  {s.orders} orders
                </Typography>
              </Stack>
              <Typography
                sx={{
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: fg.primary,
                  flexShrink: 0,
                }}
              >
                {money(s.revenue)}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </SectionCard>
    </Stack>
  );
}
