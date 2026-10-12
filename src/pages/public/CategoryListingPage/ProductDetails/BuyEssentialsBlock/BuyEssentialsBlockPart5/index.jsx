// @ts-nocheck
import { Typography } from "@mui/material";
import { typefaces, palette } from "@/lib/theme";

export default function BuyEssentialsBlockPart5({ PRODUCT }) {
  return (
    PRODUCT.trackInventory && PRODUCT.stockCount <= 10 && (
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 12,
          fontWeight: 700,
          color: palette.danger,
        }}
      >
        {PRODUCT.stockCount > 0
          ? `Only ${PRODUCT.stockCount} left in stock — order soon`
          : "Out of stock"}
      </Typography>
    )
  );
}
