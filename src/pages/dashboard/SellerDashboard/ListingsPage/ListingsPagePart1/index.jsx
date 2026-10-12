// @ts-nocheck
import { Stack } from "@mui/material";
import { FilterChips, Toolbar } from "../../SellerUi";

export default function ListingsPagePart1({ border, fg, filter, main, search, setFilter, setSearch, tabs }) {
  return (
    <Stack gap={1.6} sx={{ mb: 2 }}>
      <FilterChips
        tabs={tabs}
        active={filter}
        onChange={setFilter}
        fg={fg}
        border={border}
        main={main}
      />
      <Toolbar
        search={search}
        onSearch={setSearch}
        placeholder="Search listings..."
        border={border}
        fg={fg}
      />
    </Stack>
  );
}
