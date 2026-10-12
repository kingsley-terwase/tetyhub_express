// @ts-nocheck
import { useColor } from "@/contexts/color";
import { Stack, InputBase } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { Search24Regular } from "@fluentui/react-icons";

// Compact search field used at the top of list/table pages.
export function SearchField({ value, onChange, placeholder = "Search..." }) {
  const { border, fg } = useColor();
  return (
    <Stack
      direction="row"
      alignItems="center"
      gap={1}
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.sm ?? 8,
        px: 1.4,
        py: 1,
        minWidth: 0,
        flex: { xs: "1 1 auto", sm: "0 1 260px" },
      }}
    >
      <Search24Regular
        style={{ fontSize: 16, color: fg.tertiary, flexShrink: 0 }}
      />
      <InputBase
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        sx={{
          fontSize: 16,
          flexGrow: 1,
          color: fg.primary,
          minWidth: 0,
          "& input": { fontSize: 16 },
        }}
      />
    </Stack>
  );
}

export default SearchField;
