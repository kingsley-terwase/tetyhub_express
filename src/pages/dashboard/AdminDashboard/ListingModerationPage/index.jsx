// @ts-nocheck

import { Box } from "@mui/material";
import { PageHeader } from "../data";

import { useListingModerationPage } from "./useListingModerationPage";
import Flagged from "./Flagged";
import ListingModerationPagePart1 from "./ListingModerationPagePart1";

export default function ListingModerationPage() {
  const { border, counts, fg, filtered, main, query, setQuery, setStatus, setTab, tab } = useListingModerationPage();

  return (
    <Box>
      <PageHeader
        title="Listing Moderation"
        subtitle="Catch problem listings before buyers ever see them."
      />

      <ListingModerationPagePart1 counts={counts} query={query} setQuery={setQuery} setTab={setTab} tab={tab} />

      <Flagged border={border} fg={fg} filtered={filtered} main={main} setStatus={setStatus} tab={tab} />
    </Box>
  );
}
