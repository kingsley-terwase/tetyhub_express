import { Box, Stack, Typography } from "@mui/material";
import { Search24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { Container } from "@/components/brand";
import { AdSlot } from "@/components/ads";
import { ProductCard, Rail, SectionBar } from "@/components/market";
import { DetailSkeleton } from "@/components/skeletons";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";
import BuyBox from "./BuyBox";
import Gallery from "./Gallery";
import InfoTabs from "./InfoTabs";
import { useProductPage } from "./useProductPage";

/** /products/:name-id — product detail page. */
export default function ProductPage() {
  const { bg, fg } = useColor();
  const navigate = useNavigate();
  const p = useProductPage();

  if (p.loading) return <DetailSkeleton />;
  if (p.notFound || !p.product) {
    return (
      <Stack alignItems="center" className="th-pop" sx={{ py: 14, textAlign: "center" }}>
        <Search24Regular style={{ fontSize: 60, color: palette.accent }} />
        <Typography sx={{ mt: 1, fontFamily: typefaces.display, fontWeight: 900, fontSize: 26, color: fg.primary }}>This product isn't available</Typography>
        <Typography sx={{ color: fg.secondary }}>It may have been removed or sold out.</Typography>
        <Box component="button" type="button" onClick={() => navigate("/categories")} sx={{ mt: 2.5, px: 3.5, py: 1.3, cursor: "pointer", border: 0, borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, color: "#fff", backgroundColor: palette.primary }}>Keep shopping</Box>
      </Stack>
    );
  }

  const { product } = p;
  return (
    <Box sx={{ backgroundColor: bg.dashboard, pb: 8 }}>
      <Container sx={{ maxWidth: 1300, pt: 3 }}>
        <Typography sx={{ mb: 2, fontSize: 13.5, color: fg.tertiary }}>Home › {product.categoryName ?? "Products"} › <strong style={{ color: "inherit" }}>{product.name}</strong></Typography>
        <Box key={product.id} className="th-slide-up" sx={{ display: "grid", gap: { xs: 3, md: 5 }, alignItems: "start", gridTemplateColumns: { xs: "1fr", lg: "1.1fr 1fr" }, mb: 4 }}>
          <Gallery images={product.images} name={product.name} discount={product.discount} active={p.image} onSelect={p.setImage} />
          <Box sx={{ display: "grid", gap: 2.5, minWidth: 0 }}>
            <BuyBox product={product} qty={p.qty} setQty={p.setQty} variantId={p.variantId} setVariantId={p.setVariantId} busy={p.busy} add={p.add} save={p.save} />
            <AdSlot placement="product-sidebar" />
          </Box>
        </Box>
        <InfoTabs product={product} />
      </Container>
      {p.related.length > 0 && (
        <Container sx={{ maxWidth: 1300, pt: 6, px: 0 }}>
          <SectionBar title="You may also like" />
          <Rail>{p.related.map((r) => <ProductCard key={r.id} product={r} width={200} />)}</Rail>
        </Container>
      )}
    </Box>
  );
}
