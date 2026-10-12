// @ts-nocheck
import { Box } from "@mui/material";
import { spacingTokens } from "@/lib/theme";
import { SAMPLE_PRODUCTS } from "../../data";
import ProductListingCard from "../../../CategoryListingPage/ProductListingCard";

export default function OverviewSectionPart2() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(1, 1fr)",
          sm: "repeat(3, 1fr)",
          lg: "repeat(4, 1fr)",
        },
        gap: spacingTokens.md,
      }}
    >
      {SAMPLE_PRODUCTS.map((p) => (
        <ProductListingCard key={p.id} product={p} />
      ))}
    </Box>
  );
}
