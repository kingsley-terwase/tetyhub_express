// @ts-nocheck
import { PageHeader, StatBlock, money } from "../../data";
import { Stack } from "@mui/material";
import { palette } from "@/lib/theme";

export default function DisputesResolutionPagePart1({ atRisk, counts }) {
  return (
    <>
    <PageHeader
            title="Disputes & Resolutions"
            subtitle="Investigate and settle order conflicts between buyers and sellers."
          />
    
          <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mb: 2.4 }}>
            <StatBlock
              label="Open disputes"
              value={String(counts.open)}
              accent={counts.open > 0 ? palette.danger : undefined}
            />
            <StatBlock
              label="Under investigation"
              value={String(counts.investigating)}
              accent={palette.info}
            />
            <StatBlock label="Value at risk" value={money(atRisk)} />
          </Stack>
    </>
  );
}
