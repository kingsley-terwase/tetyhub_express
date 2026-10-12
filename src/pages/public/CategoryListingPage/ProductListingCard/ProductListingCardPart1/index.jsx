// @ts-nocheck
import { Box, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

export default function ProductListingCardPart1({ discount }) {
  return (
    discount && (
      <Box
        sx={{
          position: "absolute",
          top: { xs: 7, sm: 10 },
          left: { xs: 7, sm: 10 },
          zIndex: 2,
          px: { xs: 0.8, sm: 1 },
          py: 0.3,
          borderRadius: radiusTokens.sm,
          background: "linear-gradient(135deg, #ef4444, #f97316)",
        }}
      >
        <Typography
          sx={{ fontSize: { xs: 9, sm: 10 }, fontWeight: 800, color: "#fff" }}
        >
          -{discount}%
        </Typography>
      </Box>
    )
  );
}
