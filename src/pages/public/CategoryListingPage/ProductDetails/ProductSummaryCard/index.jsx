// @ts-nocheck
import { Box } from "@mui/material";

import { spacingTokens, radiusTokens } from "@/lib/theme";

import { useProductSummaryCard } from "./useProductSummaryCard";
import QuestionsAboutThis from "./QuestionsAboutThis";
import ProductSummaryCardPart3 from "./ProductSummaryCardPart3";
import ProductSummaryCardPart2 from "./ProductSummaryCardPart2";
import ProductSummaryCardPart1 from "./ProductSummaryCardPart1";

// A condensed recap of the buy box — thumbnail, name, price, a quick
// "Add to Cart", and a chat prompt — placed at the natural end of the
// description/specs/reviews content, right before related products.
// Distinct from the main sticky buy box up top: that one follows you as
// you scroll past the description; this one is a one-time recap you land
// on once you've actually finished reading, so you don't have to scroll
// back up to act on it.
export default function ProductSummaryCard({ product, fg, border, main, bg }) {
  const { discount, handleAddToCart, loading, originalPrice, outOfStock, price, primaryImage } = useProductSummaryCard({ product, fg, border, main, bg });

  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        backgroundColor: bg.secondary,
        p: { xs: spacingTokens.md, md: spacingTokens.lg },
        display: "flex",
        flexWrap: "wrap",
        gap: 2,
        alignItems: "center",
      }}
    >
      <ProductSummaryCardPart1 border={border} primaryImage={primaryImage} product={product} />

      <ProductSummaryCardPart2 discount={discount} fg={fg} originalPrice={originalPrice} price={price} product={product} />

      <ProductSummaryCardPart3 handleAddToCart={handleAddToCart} loading={loading} main={main} outOfStock={outOfStock} />

      <QuestionsAboutThis border={border} fg={fg} main={main} />
    </Box>
  );
}