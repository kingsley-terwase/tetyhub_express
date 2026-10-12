// @ts-nocheck
import { Box } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

export default function ProductSummaryCardPart1({ border, primaryImage, product }) {
  return (
    <Box
      sx={{
        width: 64,
        height: 64,
        borderRadius: radiusTokens.sm,
        overflow: "hidden",
        border: `1px solid ${border.primary}`,
        backgroundColor: "#fff",
        flexShrink: 0,
      }}
    >
      <Box
        component="img"
        src={primaryImage}
        alt={product.name}
        sx={{ width: "100%", height: "100%", objectFit: "contain" }}
      />
    </Box>
  );
}
