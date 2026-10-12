// @ts-nocheck
import { Box, Typography } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";

function StatBlock({ label, value, fg, border, accent }) {
  return (
    <Box
      sx={{
        flex: 1,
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
    </Box>
  );
}

export default StatBlock;
