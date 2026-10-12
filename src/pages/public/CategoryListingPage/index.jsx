// @ts-nocheck

import { Box } from "@mui/material";

import { useCategoryListingPage } from "./useCategoryListingPage";
import ProductsFound from "./ProductsFound";
import TopCategoryPill from "./TopCategoryPill";

export default function CategoryListingPage() {
  const { activeCategory, bg, border, categories, fg, handleSelectCategory, loading, main, page, products, setPage, setSortOpen, totalCount, totalPages } = useCategoryListingPage();

  return (
    <Box sx={{ backgroundColor: bg.primary }}>
      {/* Top category pill strip */}
      <TopCategoryPill activeCategory={activeCategory} border={border} categories={categories} fg={fg} handleSelectCategory={handleSelectCategory} main={main} />

      <ProductsFound activeCategory={activeCategory} border={border} fg={fg} handleSelectCategory={handleSelectCategory} loading={loading} main={main} page={page} products={products} setPage={setPage} setSortOpen={setSortOpen} totalCount={totalCount} totalPages={totalPages} />
    </Box>
  );
}
