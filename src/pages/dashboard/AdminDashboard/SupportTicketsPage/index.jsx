// @ts-nocheck

import { Box } from "@mui/material";
import { PageHeader } from "../data";

import { useSupportTicketsPage } from "./useSupportTicketsPage";
import Resolved from "./Resolved";
import Priority from "./Priority";
import SupportTicketsPagePart2 from "./SupportTicketsPagePart2";
import SupportTicketsPagePart1 from "./SupportTicketsPagePart1";

export default function SupportTicketsPage() {
  const { border, claim, counts, fg, filtered, main, query, resolve, selected, setQuery, setSelected, setTab, statusChipKey, tab } = useSupportTicketsPage();

  return (
    <Box>
      <PageHeader
        title="Support Tickets"
        subtitle="Buyer and seller help requests outside of order disputes."
      />

      <SupportTicketsPagePart1 counts={counts} />

      <SupportTicketsPagePart2 counts={counts} query={query} setQuery={setQuery} setTab={setTab} tab={tab} />

      <Priority claim={claim} fg={fg} filtered={filtered} resolve={resolve} setSelected={setSelected} statusChipKey={statusChipKey} tab={tab} />

      <Resolved border={border} claim={claim} fg={fg} main={main} resolve={resolve} selected={selected} setSelected={setSelected} statusChipKey={statusChipKey} />
    </Box>
  );
}
