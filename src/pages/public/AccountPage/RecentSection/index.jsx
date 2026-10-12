// @ts-nocheck
import { Box } from "@mui/material";
import { spacingTokens } from "@/lib/theme";
import ProductListingCard from "../../CategoryListingPage/ProductListingCard";
import SectionHeader from "../SectionHeader";
import { SAMPLE_PRODUCTS } from "../data";

function RecentSection({ bg, fg, border, main }) {
  return (
    <Box>
      <SectionHeader
        title="Recently Viewed"
        subtitle="Pick up where you left off."
        fg={fg}
      />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, 1fr)",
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
    </Box>
  );
}

export default RecentSection;
