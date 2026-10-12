// @ts-nocheck
import { Box, Typography, Stack } from "@mui/material";
import { typefaces, palette } from "@/lib/theme";

export default function ProductSummaryCardPart2({ discount, fg, originalPrice, price, product }) {
  return (
    <Box sx={{ flexGrow: 1, minWidth: 180 }}>
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 13.5,
          fontWeight: 600,
          color: fg.primary,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          maxWidth: 320,
        }}
      >
        {product.name}
      </Typography>
      <Stack direction="row" alignItems="baseline" gap={1}>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 17,
            fontWeight: 800,
            color: fg.primary,
          }}
        >
          ₦{price.toLocaleString()}
        </Typography>
        {originalPrice && (
          <>
            <Typography
              sx={{
                fontFamily: typefaces.primary,
                fontSize: 12,
                color: fg.tertiary,
                textDecoration: "line-through",
              }}
            >
              ₦{originalPrice.toLocaleString()}
            </Typography>
            <Typography
              sx={{
                fontFamily: typefaces.primary,
                fontSize: 11.5,
                fontWeight: 700,
                color: palette.danger,
              }}
            >
              -{discount}%
            </Typography>
          </>
        )}
      </Stack>
    </Box>
  );
}
