import { Box } from "@mui/material";
import { ProductCard, Rail, SectionBar } from "@/components/market";
import { ProductCardSkeleton } from "@/components/skeletons";
import { Reveal } from "@/components/brand";
import { useColor } from "@/contexts/color";
import { radius, shadowColors } from "@/lib/theme";

/** A titled horizontal shelf of product cards (skeleton while loading, hidden when empty). */
export default function ProductShelf({ title, subtitle, products, loading = false, to = "/categories" }) {
  const { bg, border, theme } = useColor();
  if (!loading && !products.length) return null;
  return (
    <Reveal>
      <Box sx={{ py: 1, borderRadius: radius[8], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}`, boxShadow: shadowColors[theme].soft }}>
        <SectionBar title={title} subtitle={subtitle} to={to} />
        <Rail>{loading ? Array.from({ length: 7 }).map((_, i) => <ProductCardSkeleton key={i} width={200} />) : products.map((p) => <ProductCard key={p.id} product={p} width={200} />)}</Rail>
      </Box>
    </Reveal>
  );
}
