// @ts-nocheck
import { Box } from "@mui/material";

import NoProductsIn from "./NoProductsIn";
import TetyhubExpress from "./TetyhubExpress";
import ProductsFound from "./ProductsFound";

export default function ProductsFoundX({ activeCategory, border, fg, loading, main, page, products, setPage, setSortOpen, totalCount, totalPages }) {
  return (
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <ProductsFound activeCategory={activeCategory} fg={fg} setSortOpen={setSortOpen} totalCount={totalCount} />
    
      <TetyhubExpress border={border} fg={fg} main={main} />
    
      <NoProductsIn activeCategory={activeCategory} fg={fg} loading={loading} main={main} page={page} products={products} setPage={setPage} totalPages={totalPages} />
    </Box>
  );
}
