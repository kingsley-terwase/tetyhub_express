// @ts-nocheck
import { Stack } from "@mui/material";
import { PillTabs, SearchField } from "../../data";
import { TABS } from "../data";

export default function AdminActivityLogPagePart2({ query, setQuery, setTab, tab }) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      alignItems={{ xs: "stretch", sm: "center" }}
      justifyContent="space-between"
      gap={1.2}
      sx={{ mb: 2 }}
    >
      <PillTabs tabs={TABS} value={tab} onChange={setTab} />
      <SearchField
        value={query}
        onChange={setQuery}
        placeholder="Search admin, action, target"
      />
    </Stack>
  );
}
