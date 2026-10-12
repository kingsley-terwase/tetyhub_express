// @ts-nocheck
import { Box, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

export default function FreeShipping({ discount, main, product }) {
  return (
    product.free_shipping && (
      <Box
        sx={{
          position: "absolute",
          top: { xs: discount ? 30 : 7, sm: discount ? 36 : 10 },
          left: { xs: 7, sm: 10 },
          zIndex: 2,
          px: { xs: 0.8, sm: 1 },
          py: 0.25,
          borderRadius: radiusTokens.sm,
          backgroundColor: main.primary,
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: 8.5, sm: 9.5 },
            fontWeight: 700,
            color: "#fff",
          }}
        >
          Free Shipping
        </Typography>
      </Box>
    )
  );
}
