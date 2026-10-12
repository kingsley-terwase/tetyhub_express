// @ts-nocheck
import { Stack, Typography, Box } from "@mui/material";
import { typefaces, radiusTokens } from "@/lib/theme";

export default function BuyEssentialsBlockPart3({ PRODUCT, discount, fg }) {
  return (
    <Stack direction="row" alignItems="baseline" gap={1} flexWrap="wrap">
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 23,
          fontWeight: 800,
          color: fg.primary,
        }}
      >
        ₦{PRODUCT.price.toLocaleString()}
      </Typography>
      {PRODUCT.originalPrice && (
        <>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 13,
              color: fg.tertiary,
              textDecoration: "line-through",
            }}
          >
            ₦{PRODUCT.originalPrice.toLocaleString()}
          </Typography>
          <Box
            sx={{
              px: 0.8,
              py: 0.2,
              borderRadius: radiusTokens.sm,
              background: "linear-gradient(135deg, #ef4444, #f97316)",
            }}
          >
            <Typography
              sx={{ fontSize: 10.5, fontWeight: 800, color: "#fff" }}
            >
              -{discount}%
            </Typography>
          </Box>
        </>
      )}
    </Stack>
  );
}
