// @ts-nocheck
import { Stack } from "@mui/material";
import { StatBlock } from "../../data";
import { palette } from "@/lib/theme";

export default function PromotionsCouponsPagePart1({ counts, coupons }) {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mb: 2.4 }}>
      <StatBlock
        label="Live coupons"
        value={String(counts.live)}
        accent={palette.success}
      />
      <StatBlock
        label="Total redemptions"
        value={coupons.reduce((s, c) => s + c.used, 0).toLocaleString()}
      />
      <StatBlock
        label="Scheduled"
        value={String(counts.scheduled)}
        accent={palette.info}
      />
    </Stack>
  );
}
