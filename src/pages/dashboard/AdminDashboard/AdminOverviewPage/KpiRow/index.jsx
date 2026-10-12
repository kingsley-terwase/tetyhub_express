// @ts-nocheck
import { Stack } from "@mui/material";
import { KpiCard, money } from "../../data";
import { Wallet24Regular, Cart24Regular, PersonAvailable24Regular, ClipboardTaskListLtr24Regular } from "@fluentui/react-icons";
import { palette } from "@/lib/theme";
import { PENDING_SELLERS, FLAGGED_LISTINGS } from "../data";

export default function KpiRow({ range, weekTotal }) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      gap={{ xs: 1.4, sm: 1.6 }}
      sx={{ mb: { xs: 2.5, md: 3 } }}
    >
      <KpiCard
        icon={Wallet24Regular}
        label={`Revenue (${range})`}
        value={money(weekTotal)}
        delta={12.4}
        accent={palette.success}
      />
      <KpiCard
        icon={Cart24Regular}
        label="Orders in progress"
        value="86"
        delta={4.1}
        accent={palette.info}
      />
      <KpiCard
        icon={PersonAvailable24Regular}
        label="Active sellers"
        value="312"
        delta={2.8}
        accent="#A371F7"
      />
      <KpiCard
        icon={ClipboardTaskListLtr24Regular}
        label="Pending approvals"
        value={String(PENDING_SELLERS.length + FLAGGED_LISTINGS.length)}
        delta={-8.3}
        accent={palette.warning}
      />
    </Stack>
  );
}
