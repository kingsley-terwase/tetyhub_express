// @ts-nocheck
import { PageHeader, StatBlock } from "../../data";
import { Stack } from "@mui/material";
import { palette } from "@/lib/theme";

export default function ReviewsModerationPagePart1({ counts }) {
  return (
    <>
    <PageHeader
            title="Reviews Moderation"
            subtitle="Keep ratings honest — catch fake or abusive reviews."
          />
    
          <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mb: 2.4 }}>
            <StatBlock
              label="Flagged reviews"
              value={String(counts.flagged)}
              accent={counts.flagged > 0 ? palette.danger : undefined}
            />
            <StatBlock
              label="Approved this week"
              value={String(counts.approved)}
              accent={palette.success}
            />
            <StatBlock label="Removed this week" value={String(counts.removed)} />
          </Stack>
    </>
  );
}
