// @ts-nocheck
import { Stack } from "@mui/material";
import { StatBlock } from "../../data";
import { palette } from "@/lib/theme";

export default function KYCVerificationPagePart1({ counts }) {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mb: 2.4 }}>
      <StatBlock
        label="Pending review"
        value={String(counts.pending)}
        accent={palette.warning}
      />
      <StatBlock
        label="Fully verified"
        value={String(counts.verified)}
        accent={palette.success}
      />
      <StatBlock
        label="Rejected"
        value={String(counts.rejected)}
        accent={counts.rejected > 0 ? palette.danger : undefined}
      />
    </Stack>
  );
}
