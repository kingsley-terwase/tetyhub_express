// @ts-nocheck

import { Stack, CircularProgress, Box } from "@mui/material";

import { useProductDetailPage } from "./useProductDetailPage";
import YouMayAlso from "./YouMayAlso";
import ProductDetailPagePart2 from "./ProductDetailPagePart2";
import ProductDetailPagePart1 from "./ProductDetailPagePart1";
import ProductNotFound from "./ProductNotFound";
import BuyExtraBlock from "./BuyExtraBlock";
import BuyEssentialsBlock from "./BuyEssentialsBlock";
import NavAndTabsBlock from "./NavAndTabsBlock";
import KeyHighlightsBlock from "./KeyHighlightsBlock";
import GalleryBlock from "./GalleryBlock";

export default function ProductDetailPage() {
  const { PRODUCT, activeImage, activeTab, addingToCart, bg, border, fg, handleAddToCart, handleCart, handleSelectSize, isDesktop, loading, main, navigate, notFound, qty, rawProduct, relatedRaw, selectedSize, setActiveImage, setActiveTab, setQty, setWishlisted, wishlisted } = useProductDetailPage();

  if (loading && !PRODUCT) {
    return (
      <Stack alignItems="center" sx={{ py: 12 }}>
        <CircularProgress sx={{ color: main.primary }} />
      </Stack>
    );
  }

  if (notFound || !PRODUCT) {
    return (
      <ProductNotFound fg={fg} main={main} navigate={navigate} />
    );
  }

  const discount = PRODUCT.originalPrice
    ? Math.round(100 - (PRODUCT.price / PRODUCT.originalPrice) * 100)
    : null;

  const galleryBlock = (
    <GalleryBlock PRODUCT={PRODUCT} activeImage={activeImage} border={border} main={main} setActiveImage={setActiveImage} />
  );

  const keyHighlightsBlock = (
    <KeyHighlightsBlock PRODUCT={PRODUCT} bg={bg} border={border} fg={fg} main={main} />
  );

  const navAndTabsBlock = (
    <NavAndTabsBlock PRODUCT={PRODUCT} activeTab={activeTab} bg={bg} border={border} fg={fg} main={main} setActiveTab={setActiveTab} />
  );

  const buyEssentialsBlock = (
    <BuyEssentialsBlock PRODUCT={PRODUCT} addingToCart={addingToCart} bg={bg} border={border} discount={discount} fg={fg} handleAddToCart={handleAddToCart} handleCart={handleCart} handleSelectSize={handleSelectSize} main={main} qty={qty} selectedSize={selectedSize} setQty={setQty} setWishlisted={setWishlisted} wishlisted={wishlisted} />
  );

  const buyExtraBlock = (
    <BuyExtraBlock PRODUCT={PRODUCT} bg={bg} border={border} fg={fg} main={main} rawProduct={rawProduct} />
  );

  return (
    <Box sx={{ backgroundColor: bg.primary }}>
      <ProductDetailPagePart1 PRODUCT={PRODUCT} border={border} fg={fg} navigate={navigate} />

      <ProductDetailPagePart2 buyEssentialsBlock={buyEssentialsBlock} buyExtraBlock={buyExtraBlock} galleryBlock={galleryBlock} isDesktop={isDesktop} keyHighlightsBlock={keyHighlightsBlock} navAndTabsBlock={navAndTabsBlock} />

      <YouMayAlso fg={fg} relatedRaw={relatedRaw} />
    </Box>
  );
}
