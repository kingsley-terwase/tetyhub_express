// @ts-nocheck
import { useColor } from "@/contexts/color";
import { Box, Typography } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";

// Small metric block — used in header stat strips (Orders, Disputes, Payments, etc).
export function StatBlock({ label, value, accent, sub }) {
  const { fg, border } = useColor();
  return (
    <Box
      sx={{
        flex: 1,
        minWidth: 0,
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        px: 2,
        py: 1.6,
      }}
    >
      <Typography sx={{ fontSize: 12, color: fg.tertiary, mb: 0.6 }}>
        {label}
      </Typography>
      <Typography
        sx={{
          fontFamily: typefaces.display,
          fontWeight: 700,
          fontSize: 19,
          color: accent ?? fg.primary,
        }}
      >
        {value}
      </Typography>
      {sub && (
        <Typography sx={{ fontSize: 11, color: fg.tertiary, mt: 0.3 }}>
          {sub}
        </Typography>
      )}
    </Box>
  );
}

export default StatBlock;
