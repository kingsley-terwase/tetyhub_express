// @ts-nocheck
import { Box } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

function SectionCard({ children, noPadding, border, sx = {} }) {
  return (
    <Box
      sx={{
        border: `1px solid ${border?.primary}`,
        borderRadius: radiusTokens.md,
        p: noPadding ? 0 : { xs: 1.75, sm: 2.4 },
        minWidth: 0,
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

export default SectionCard;
