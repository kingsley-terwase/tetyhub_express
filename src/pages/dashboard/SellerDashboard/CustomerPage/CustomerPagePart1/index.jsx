// @ts-nocheck
import { Stack } from "@mui/material";
import { FilterChips, Toolbar, Select } from "../../SellerUi";
import { SEGMENT_TONE } from "../data";

export default function CustomerPagePart1({ border, fg, filter, main, search, segmentSelect, setFilter, setSearch, setSegmentSelect, tabs }) {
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
        placeholder="Search customers..."
        border={border}
        fg={fg}
        right={
          <Select
            value={segmentSelect}
            onChange={setSegmentSelect}
            options={[
              { value: "all", label: "All segments" },
              ...Object.keys(SEGMENT_TONE).map((s) => ({
                value: s,
                label: s,
              })),
            ]}
            border={border}
            fg={fg}
          />
        }
      />
    </Stack>
  );
}
