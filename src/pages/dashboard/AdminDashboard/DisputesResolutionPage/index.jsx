// @ts-nocheck

import { Box } from "@mui/material";

import { useDisputesResolutionPage } from "./useDisputesResolutionPage";
import Resolution from "./Resolution";
import DisputesResolutionPagePart3 from "./DisputesResolutionPagePart3";
import DisputesResolutionPagePart2 from "./DisputesResolutionPagePart2";
import DisputesResolutionPagePart1 from "./DisputesResolutionPagePart1";

export default function DisputesResolutionPage() {
  const { atRisk, border, counts, fg, filtered, main, query, resolve, selected, setQuery, setSelected, setTab, statusChipKey, tab } = useDisputesResolutionPage();

  return (
    <Box>
      <DisputesResolutionPagePart1 atRisk={atRisk} counts={counts} />

      <DisputesResolutionPagePart2 counts={counts} query={query} setQuery={setQuery} setTab={setTab} tab={tab} />

      <DisputesResolutionPagePart3 border={border} fg={fg} filtered={filtered} setSelected={setSelected} statusChipKey={statusChipKey} tab={tab} />

      <Resolution border={border} fg={fg} main={main} resolve={resolve} selected={selected} setSelected={setSelected} />
    </Box>
  );
}
