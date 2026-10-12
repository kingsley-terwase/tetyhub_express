// @ts-nocheck
import { Box, Stack } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { ChevronDown24Regular } from "@fluentui/react-icons";

function Select({ value, onChange, options, border, fg }) {
  return (
    <Box sx={{ position: "relative", flexShrink: 0 }}>
      <Stack
        component="select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        direction="row"
        sx={{
          appearance: "none",
          border: `1px solid ${border.primary}`,
          borderRadius: radiusTokens.sm ?? 8,
          px: 1.4,
          py: 1,
          pr: 3.4,
          fontSize: 13,
          fontWeight: 600,
          color: fg.primary,
          backgroundColor: "transparent",
          cursor: "pointer",
          minHeight: 44,
        }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </Stack>
      <ChevronDown24Regular
        style={{
          position: "absolute",
          right: 10,
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: 14,
          color: fg.tertiary,
          pointerEvents: "none",
        }}
      />
    </Box>
  );
}

export default Select;
