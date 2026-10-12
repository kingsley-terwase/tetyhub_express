// @ts-nocheck
import { Box } from "@mui/material";
import { spacingTokens } from "@/lib/theme";
import CategorySidebar from "../CategorySidebar";

import ProductsFoundX from "./ProductsFoundX";

export default function ProductsFound({ activeCategory, border, fg, handleSelectCategory, loading, main, page, products, setPage, setSortOpen, totalCount, totalPages }) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: spacingTokens.lg,
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        py: spacingTokens.lg,
      }}
    >
      <CategorySidebar
        activeCategory={activeCategory?.name}
        onSelectCategory={handleSelectCategory}
      />
    
      <ProductsFoundX activeCategory={activeCategory} border={border} fg={fg} loading={loading} main={main} page={page} products={products} setPage={setPage} setSortOpen={setSortOpen} totalCount={totalCount} totalPages={totalPages} />
    </Box>
  );
}
