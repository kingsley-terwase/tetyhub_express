// @ts-nocheck

import { Box, Stack } from "@mui/material";
import { PageHeader, StatBlock, money } from "../data";
import { palette } from "@/lib/theme";

import { useBuyersDirectoryPage } from "./useBuyersDirectoryPage";
import Overview from "./Overview";
import BuyersDirectoryPagePart2 from "./BuyersDirectoryPagePart2";
import BuyersDirectoryPagePart1 from "./BuyersDirectoryPagePart1";

export default function BuyersDirectoryPage() {
  const { border, buyers, counts, fg, filtered, query, selected, setQuery, setSelected, setStatus, setTab, tab, totalSpend } = useBuyersDirectoryPage();

  return (
    <Box>
      <PageHeader
        title="Buyers Directory"
        subtitle="Customer accounts across the platform."
      />

      <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mb: 2.4 }}>
        <StatBlock label="Total buyers" value={String(buyers.length)} />
        <StatBlock label="Lifetime spend" value={money(totalSpend)} />
        <StatBlock
          label="Flagged / banned"
          value={String(counts.flagged + counts.banned)}
          accent={counts.flagged + counts.banned > 0 ? palette.danger : undefined}
        />
      </Stack>

      <BuyersDirectoryPagePart1 counts={counts} query={query} setQuery={setQuery} setTab={setTab} tab={tab} />

      <BuyersDirectoryPagePart2 border={border} fg={fg} filtered={filtered} setSelected={setSelected} setStatus={setStatus} />

      <Overview border={border} fg={fg} selected={selected} setSelected={setSelected} setStatus={setStatus} />
    </Box>
  );
}
