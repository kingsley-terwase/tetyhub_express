// @ts-nocheck
import { Stack } from "@mui/material";
import { StatBlock, money } from "../../data";
import { palette } from "@/lib/theme";

export default function PaymentsPayoutsPagePart1({ failedCount, pendingPayouts, totalRevenue }) {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mb: 2.4 }}>
      <StatBlock
        label="Platform fees collected"
        value={money(totalRevenue)}
        accent={palette.success}
      />
      <StatBlock
        label="Pending payouts"
        value={money(pendingPayouts)}
        accent={palette.warning}
      />
      <StatBlock
        label="Failed transfers"
        value={String(failedCount)}
        accent={failedCount > 0 ? palette.danger : undefined}
      />
    </Stack>
  );
}
