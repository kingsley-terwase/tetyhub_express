// @ts-nocheck
import { PageHeader, StatBlock } from "../../data";
import { Stack } from "@mui/material";
import { palette } from "@/lib/theme";

export default function SellersDirectoryPart1({ avgRating, counts, sellers }) {
  return (
    <>
    <PageHeader
            title="Sellers Directory"
            subtitle="Every seller currently trading on TetyHub."
          />
    
          <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mb: 2.4 }}>
            <StatBlock label="Total sellers" value={String(sellers.length)} />
            <StatBlock
              label="Average rating"
              value={`${avgRating} ★`}
              accent={palette.warning}
            />
            <StatBlock
              label="Suspended"
              value={String(counts.suspended)}
              accent={counts.suspended > 0 ? palette.danger : undefined}
            />
          </Stack>
    </>
  );
}
