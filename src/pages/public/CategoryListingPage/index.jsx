import { Fragment } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Search24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { Container, Reveal } from "@/components/brand";
import { AdSlot } from "@/components/ads";
import { ProductCard } from "@/components/market";
import { GridSkeleton } from "@/components/skeletons";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";
import CategoryHero from "./CategoryHero";
import FiltersPanel from "./FiltersPanel";
import PageNav from "./PageNav";
import { useCategoryPage } from "./useCategoryPage";

/** /category/:slug — products in a category (or all categories), filterable and paged. */
export default function CategoryListingPage() {
  const { bg, fg } = useColor();
  const navigate = useNavigate();
  const c = useCategoryPage();
  const empty = !c.list.loading && c.products.length === 0;

  return (
    <Box sx={{ backgroundColor: bg.dashboard, pb: 8 }}>
      <CategoryHero category={c.category} subs={c.subs} subcategory={c.subcategory} loading={c.loadingMeta} count={c.list.loading ? null : c.products.length} onSub={(s) => c.set({ subcategory: s })} />
      <Container sx={{ maxWidth: 1400, pt: 4 }}>
        <Box sx={{ display: "grid", gap: 3, alignItems: "start", gridTemplateColumns: { xs: "1fr", lg: "270px 1fr" } }}>
          <Box sx={{ position: { lg: "sticky" }, top: { lg: 150 }, display: "grid", gap: 2.5 }}><FiltersPanel sort={c.sort} maxPrice={c.maxPrice} priceCeiling={c.priceCeiling} set={c.set} /><Box sx={{ display: { xs: "none", lg: "block" } }}><AdSlot placement="category-sidebar" /></Box></Box>
          <Box>
            <AdSlot placement="category-top" sx={{ mb: 2.5 }} />
            {c.list.loading || c.loadingMeta ? <GridSkeleton count={12} /> : c.notFound ? (
              <Stack alignItems="center" className="th-pop" sx={{ py: 10, textAlign: "center", color: fg.secondary }}>
                <Search24Regular style={{ fontSize: 56 }} /><Typography sx={{ mt: 1, fontFamily: typefaces.display, fontWeight: 900, fontSize: 22, color: fg.primary }}>We couldn't find that category</Typography>
                <Box component="button" type="button" onClick={() => navigate("/categories")} sx={{ mt: 2, px: 3, py: 1.2, cursor: "pointer", border: 0, borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, color: "#fff", backgroundColor: palette.primary }}>Browse all products</Box>
              </Stack>
            ) : empty ? (
              <Stack alignItems="center" className="th-pop" sx={{ py: 10, textAlign: "center" }}>
                <Search24Regular style={{ fontSize: 56, color: palette.accent }} /><Typography sx={{ mt: 1, fontFamily: typefaces.display, fontWeight: 900, fontSize: 22, color: fg.primary }}>No products here yet</Typography>
                <Typography sx={{ color: fg.secondary }}>Try another category or clear your filters.</Typography>
              </Stack>
            ) : (
              <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(3, 1fr)", xl: "repeat(4, 1fr)" } }}>
                {c.products.map((p, i) => (
                  <Fragment key={p.id}>
                    {i > 0 && i % 8 === 5 && <AdSlot placement="category-inline" />}
                    <Reveal delay={(i % 4) * 60}><ProductCard product={p} /></Reveal>
                  </Fragment>
                ))}
              </Box>
            )}
            <PageNav page={c.page} totalPages={c.totalPages} onPage={(p) => c.set({ page: p })} />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
