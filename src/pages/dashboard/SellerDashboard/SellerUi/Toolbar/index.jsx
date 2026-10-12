// @ts-nocheck
import { Stack, InputBase } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { Search24Regular } from "@fluentui/react-icons";

// Search input + optional select, matching the Customers page toolbar
export function Toolbar({
  search,
  onSearch,
  placeholder = "Search...",
  right,
  border,
  fg,
}) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      gap={1.2}
      sx={{ minWidth: 0 }}
    >
      <Stack
        direction="row"
        alignItems="center"
        gap={1}
        sx={{
          flexGrow: 1,
          minWidth: 0,
          border: `1px solid ${border.primary}`,
          borderRadius: radiusTokens.sm ?? 8,
          px: 1.4,
          py: 1,
        }}
      >
        <Search24Regular
          style={{ fontSize: 16, color: fg.tertiary, flexShrink: 0 }}
        />
        <InputBase
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder={placeholder}
          sx={{ fontSize: 13.5, flexGrow: 1, color: fg.primary, minWidth: 0 }}
        />
      </Stack>
      {right}
    </Stack>
  );
}

export default Toolbar;
