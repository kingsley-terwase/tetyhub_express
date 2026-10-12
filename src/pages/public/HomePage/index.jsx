import { Box, Stack } from "@mui/material";
import { Container } from "@/components/brand";
import { useColor } from "@/contexts/color";
import { useMarketplaceHome } from "@/Hooks/marketplace";
import FlashSales from "./sections/FlashSales";
import HeroSection from "./sections/HeroSection";
import MoreToLove from "./sections/MoreToLove";
import ProductShelf from "./sections/ProductShelf";
import QuickTiles from "./sections/QuickTiles";
import ServiceCategoryGrid from "./sections/ServiceCategoryGrid";
import ServicesBand from "./sections/ServicesBand";
import TopCategories from "./sections/TopCategories";

/**
 * Marketplace home: products + services, nothing else.
 * Data: useMarketplaceHome() → /categories, /products/featured, /products
 * (with graceful mock fallback per slice).
 */
export default function HomePage() {
  const { bg } = useColor();
  const { categories, featured, products } = useMarketplaceHome();
  const bestSellers = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 12);
  const budget = products.filter((p) => p.price <= 25000).slice(0, 12);

  return (
    <Box sx={{ backgroundColor: bg.dashboard, pb: 8, overflowX: "hidden" }}>
      <Container sx={{ maxWidth: 1400, pt: 2 }}>
        <Stack gap={{ xs: 4, md: 6 }}>
          <HeroSection categories={categories} />
          <QuickTiles />
          <FlashSales products={products} />
          <ProductShelf title="Top picks for you" subtitle="Featured by TetyHub" products={featured.slice(0, 12)} />
          <ServicesBand />
          <TopCategories categories={categories} />
          <ProductShelf title="Best sellers" subtitle="What everyone is buying" products={bestSellers} />
          <ServiceCategoryGrid />
          <ProductShelf title="Budget finds" subtitle="Great things under ₦25,000" products={budget} />
          <MoreToLove products={products} />
        </Stack>
      </Container>
    </Box>
  );
}
