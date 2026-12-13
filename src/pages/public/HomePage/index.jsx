import { Box, Stack } from "@mui/material";
import { Container } from "@/components/brand";
import { AdSlot, LandingCampaignModal } from "@/components/ads";
import { useColor } from "@/contexts/color";
import { gradients } from "@/lib/theme";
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
  const { loading, categories, featured, products } = useMarketplaceHome();
  const bestSellers = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 12);
  const budget = products.filter((p) => p.price <= 25000).slice(0, 12);

  return (
    <Box sx={{ backgroundColor: bg.dashboard, backgroundImage: gradients.mesh, backgroundRepeat: "no-repeat", backgroundSize: "100% 700px", pb: 8, overflowX: "hidden" }}>
      <LandingCampaignModal />
      <Container sx={{ maxWidth: 1400, pt: 2 }}>
        <Stack gap={{ xs: 4, md: 6 }}>
          <HeroSection categories={categories} />
          <QuickTiles />
          <AdSlot placement="home-leaderboard" />
          <FlashSales products={products} loading={loading} />
          <ProductShelf title="Top picks for you" subtitle="Featured by TetyHub" products={featured.slice(0, 12)} loading={loading} />
          <AdSlot placement="home-billboard" />
          <ServicesBand />
          <TopCategories categories={categories} loading={loading} />
          <ProductShelf title="Best sellers" subtitle="What everyone is buying" products={bestSellers} loading={loading} />
          <ServiceCategoryGrid />
          <ProductShelf title="Budget finds" subtitle="Great things under ₦25,000" products={budget} loading={loading} />
          <AdSlot placement="home-lower" />
          <MoreToLove products={products} />
        </Stack>
      </Container>
    </Box>
  );
}
