// @ts-nocheck
import { Stack } from "@mui/material";

import RecentActivity from "./RecentActivity";
import RevenueX from "./RevenueX";

export default function Revenue({ bg, border, fg, main, weekTotal }) {
  return (
    <Stack
      direction={{ xs: "column", lg: "row" }}
      gap={{ xs: 1.4, sm: 1.6 }}
      sx={{ mb: { xs: 2.5, md: 3 } }}
    >
      <RevenueX bg={bg} border={border} fg={fg} main={main} weekTotal={weekTotal} />
    
      <RecentActivity border={border} fg={fg} />
    </Stack>
  );
}
