import { useMemo } from "react";
import { Box } from "@mui/material";
import { Flash24Filled } from "@fluentui/react-icons";
import { ProductCardSkeleton } from "@/components/skeletons";
import { Countdown, ProductCard, Rail, SectionBar } from "@/components/market";
import { endOfToday } from "@/lib/marketplace";
import { palette, radius } from "@/lib/theme";

/** Red "Flash Sales" band: biggest discounts first, live countdown to midnight. */
export default function FlashSales({ products, loading = false }) {
  const deals = useMemo(() => products.filter((p) => p.discount).sort((a, b) => b.discount - a.discount).slice(0, 14), [products]);
  const endsAt = useMemo(() => endOfToday(), []);
  if (!loading && !deals.length) return null;

  return (
    <Box sx={{ borderRadius: radius[8], overflow: "hidden", background: `linear-gradient(135deg, ${palette.hot}, #9F1239)` }}>
      <SectionBar tone="solid" bandColor="transparent" title={<Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 1 }}><Flash24Filled className="th-blink" style={{ fontSize: 30, color: "#FFD166" }} /> Flash Sales</Box>} to="/categories" linkLabel="See all" right={<Countdown endsAt={endsAt} />} />
      <Rail sx={{ pb: 1 }}>
        {loading ? Array.from({ length: 7 }).map((_, i) => <ProductCardSkeleton key={i} width={200} />) : deals.map((p) => <ProductCard key={p.id} product={p} width={200} />)}
      </Rail>
    </Box>
  );
}
