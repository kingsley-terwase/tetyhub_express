// @ts-nocheck
import { paths } from "@/lib/slug";
import { useState } from "react";
import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { useColor } from "@/contexts/color";
import { radiusTokens } from "@/lib/theme";
import TetyhubExpress from "./TetyhubExpress";
import ProductListingCardPart3 from "./ProductListingCardPart3";
import ProductListingCardPart2 from "./ProductListingCardPart2";
import FreeShipping from "./FreeShipping";
import ProductListingCardPart1 from "./ProductListingCardPart1";

export default function ProductListingCard({ product }) {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();
  const [wishlisted, setWishlisted] = useState(false);

  // API fields: price/compare_at_price come back as strings, and discount
  // is precomputed server-side — use it if present, only fall back to
  // computing it ourselves if the backend didn't send one.
  const price = Number(product.price) || 0;
  const originalPrice = product.compare_at_price
    ? Number(product.compare_at_price)
    : null;
  const discount =
    product.discount ??
    (originalPrice ? Math.round(100 - (price / originalPrice) * 100) : null);

  const image = product.thumbnail || product.images?.[0]?.url;
  const rating = product.avg_rating ? Number(product.avg_rating) : 0;
  const ratingCount = product.review_count || 0;

  return (
    <Box
      onClick={() => navigate(paths.product(product))}
      sx={{
        position: "relative",
        cursor: "pointer",
        borderRadius: radiusTokens.md,
        border: `1px solid ${border.primary}`,
        backgroundColor: bg.secondary,
        overflow: "hidden",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 16px 30px -16px rgba(0,0,0,0.3)",
        },
        "&:hover .plc-img": { transform: "scale(1.07)" },
      }}
    >
      <ProductListingCardPart1 discount={discount} />

      <FreeShipping discount={discount} main={main} product={product} />

      <ProductListingCardPart2 setWishlisted={setWishlisted} wishlisted={wishlisted} />

      <ProductListingCardPart3 image={image} product={product} />

      <TetyhubExpress discount={discount} fg={fg} main={main} originalPrice={originalPrice} price={price} product={product} rating={rating} ratingCount={ratingCount} />
    </Box>
  );
}