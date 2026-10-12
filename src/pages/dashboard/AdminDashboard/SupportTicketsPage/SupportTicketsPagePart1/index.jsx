// @ts-nocheck
import { Stack } from "@mui/material";
import { StatBlock } from "../../data";
import { palette } from "@/lib/theme";

export default function SupportTicketsPagePart1({ counts }) {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mb: 2.4 }}>
      <StatBlock
        label="Open tickets"
        value={String(counts.open)}
        accent={palette.danger}
      />
      <StatBlock
        label="Being worked"
        value={String(counts.pending)}
        accent={palette.warning}
      />
      <StatBlock
        label="Resolved this week"
        value={String(counts.resolved)}
        accent={palette.success}
      />
    </Stack>
  );
}
