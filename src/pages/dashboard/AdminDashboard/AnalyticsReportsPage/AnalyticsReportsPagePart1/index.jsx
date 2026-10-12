// @ts-nocheck
import { Stack } from "@mui/material";
import { StatBlock, money } from "../../data";
import { CATEGORY_PERF } from "../data";
import { palette } from "@/lib/theme";

export default function AnalyticsReportsPagePart1() {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mb: 2.4 }}>
      <StatBlock
        label="Total GMV"
        value={money(CATEGORY_PERF.reduce((s, c) => s + c.value, 0))}
        sub="Across all categories"
      />
      <StatBlock
        label="Repeat buyer rate"
        value="41%"
        sub="Ordered more than once"
        accent={palette.success}
      />
      <StatBlock label="New sellers" value="18" sub="Joined this period" />
    </Stack>
  );
}
