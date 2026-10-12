// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState } from "react";
import { Box } from "@mui/material";
import { PillTabs } from "../data";

import { RANGE_TABS } from "./data";
import RevenueByCategory from "./RevenueByCategory";
import AnalyticsReportsPagePart1 from "./AnalyticsReportsPagePart1";
import ExportReport from "./ExportReport";

export default function AnalyticsReportsPage() {
  const { fg, border, main, bg } = useColor();
  const [range, setRange] = useState("30d");

  return (
    <Box>
      <ExportReport border={border} fg={fg} />

      <AnalyticsReportsPagePart1 />

      <Box sx={{ mb: { xs: 2.5, md: 3 } }}>
        <PillTabs tabs={RANGE_TABS} value={range} onChange={setRange} />
      </Box>

      <RevenueByCategory bg={bg} border={border} fg={fg} main={main} />
    </Box>
  );
}
