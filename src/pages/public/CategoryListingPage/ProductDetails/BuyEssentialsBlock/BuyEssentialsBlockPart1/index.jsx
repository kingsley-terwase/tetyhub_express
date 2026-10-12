// @ts-nocheck
import { Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";

export default function BuyEssentialsBlockPart1({ PRODUCT, fg }) {
  return (
    <Typography
      sx={{
        fontFamily: typefaces.primary,
        fontSize: { xs: 16, md: 18 },
        fontWeight: 700,
        color: fg.primary,
        lineHeight: 1.35,
      }}
    >
      {PRODUCT.name}
    </Typography>
  );
}
