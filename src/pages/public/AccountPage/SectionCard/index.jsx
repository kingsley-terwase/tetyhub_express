// @ts-nocheck
import { Box } from "@mui/material";
import { radiusTokens, spacingTokens } from "@/lib/theme";

function SectionCard({ children, border, bg }) {
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        backgroundColor: bg.primary,
        p: { xs: 1.6, sm: spacingTokens.md },
      }}
    >
      {children}
    </Box>
  );
}

export default SectionCard;
