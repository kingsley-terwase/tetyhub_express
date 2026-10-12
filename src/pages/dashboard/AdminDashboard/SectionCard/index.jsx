// @ts-nocheck
import { useColor } from "@/contexts/color";
import { Box } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { fadeUp } from "../constants";

// A bordered content panel — the base unit every table/list/chart sits in.
export function SectionCard({ children, sx, noPadding }) {
  const { border, bg } = useColor();
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        backgroundColor: bg.tertiary,
        borderRadius: radiusTokens.lg,
        p: noPadding ? 0 : { xs: 1.75, sm: 2.4 },
        animation: `${fadeUp} 0.3s ease-out both`,
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

export default SectionCard;
