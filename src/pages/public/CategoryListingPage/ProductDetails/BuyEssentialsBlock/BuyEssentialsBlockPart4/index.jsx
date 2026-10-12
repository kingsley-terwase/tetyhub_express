// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import StarRow from "../../Starrow";
import { typefaces } from "@/lib/theme";

export default function BuyEssentialsBlockPart4({ PRODUCT, main }) {
  return (
    <Stack direction="row" alignItems="center" gap={1}>
      <StarRow rating={PRODUCT.rating} size={14} />
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 12,
          color: main.primary,
          fontWeight: 600,
        }}
      >
        ({PRODUCT.ratingCount.toLocaleString()})
      </Typography>
    </Stack>
  );
}
