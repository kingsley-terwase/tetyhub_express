// @ts-nocheck

import { Box } from "@mui/material";

import { useSellersDirectory } from "./useSellersDirectory";
import Overview from "./Overview";
import Since from "./Since";
import SellersDirectoryPart2 from "./SellersDirectoryPart2";
import SellersDirectoryPart1 from "./SellersDirectoryPart1";

export default function SellersDirectory() {
  const { avgRating, border, counts, fg, filtered, query, selected, sellers, setQuery, setSelected, setTab, tab, toggleStatus } = useSellersDirectory();

  return (
    <Box>
      <SellersDirectoryPart1 avgRating={avgRating} counts={counts} sellers={sellers} />

      <SellersDirectoryPart2 counts={counts} query={query} setQuery={setQuery} setTab={setTab} tab={tab} />

      <Since border={border} fg={fg} filtered={filtered} setSelected={setSelected} toggleStatus={toggleStatus} />

      <Overview border={border} fg={fg} selected={selected} setSelected={setSelected} toggleStatus={toggleStatus} />
    </Box>
  );
}
