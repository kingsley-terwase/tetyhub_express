// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { useState, useMemo } from "react";
import { Box } from "@mui/material";
import { PageHeader, PillTabs } from "../data";

import MarketplaceHealth from "./MarketplaceHealth";

import { REVENUE_SERIES, RANGE_TABS } from "./data";

import PendingQueuesRecent from "./PendingQueuesRecent";
import Revenue from "./Revenue";
import KpiRow from "./KpiRow";
import UrgentBannerOnly from "./UrgentBannerOnly";

export default function AdminOverviewPage() {
  const { fg, fg2, bg, border, main } = useColor();
  const navigate = useNavigate();
  const [range, setRange] = useState("7d");

  const weekTotal = useMemo(
    () => REVENUE_SERIES.reduce((s, d) => s + d.revenue, 0),
    [],
  );

  return (
    <Box>
      <PageHeader
        title="Admin Overview"
        subtitle="Everything moving through TetyHub right now."
        action={
          <PillTabs tabs={RANGE_TABS} value={range} onChange={setRange} />
        }
      />

      {/* ---- Urgent banner: only shows when something actually needs eyes ---- */}
      <UrgentBannerOnly fg={fg} navigate={navigate} />

      {/* ---- KPI row ---- */}
      <KpiRow range={range} weekTotal={weekTotal} />

      {/* ---- Chart + Activity ---- */}
      <MarketplaceHealth />
      <Revenue bg={bg} border={border} fg={fg} main={main} weekTotal={weekTotal} />

      {/* ---- Pending queues + recent orders ---- */}
      <PendingQueuesRecent border={border} fg={fg} main={main} navigate={navigate} />
    </Box>
  );
}
