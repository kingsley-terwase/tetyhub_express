import { Box, Stack, Typography } from "@mui/material";
import { Search24Regular } from "@fluentui/react-icons";
import { Container, Reveal } from "@/components/brand";
import { AdSlot } from "@/components/ads";
import { CtaBand } from "@/components/marketing";
import { ServiceCard } from "@/components/market";
import { GridSkeleton } from "@/components/skeletons";
import { useColor } from "@/contexts/color";
import { typefaces } from "@/lib/theme";
import FilterPanel from "./FilterPanel";
import ServicesHero from "./ServicesHero";
import { useServiceFilters } from "./useServiceFilters";

export default function ServicesPage() {
  const { bg, fg } = useColor();
  const f = useServiceFilters();
  return (
    <Box sx={{ backgroundColor: bg.dashboard }}>
      <ServicesHero query={f.query} onQuery={f.setQuery} category={f.category} onCategory={f.setCategory} categories={f.categories} />
      <Container sx={{ maxWidth: 1400, py: { xs: 4, md: 6 } }}>
        <AdSlot placement="services-top" sx={{ mb: 3 }} />
        <Box sx={{ display: "grid", gap: 3, alignItems: "start", gridTemplateColumns: { xs: "1fr", lg: "280px 1fr" } }}>
          <Box sx={{ position: { lg: "sticky" }, top: { lg: 150 } }}><FilterPanel f={f} /></Box>
          <Box>
            <Typography sx={{ mb: 2, fontFamily: typefaces.display, fontWeight: 900, fontSize: 20, color: fg.primary }}>{f.loading ? "Finding services…" : `${f.results.length} service${f.results.length === 1 ? "" : "s"} found`}</Typography>
            {f.loading ? <GridSkeleton kind="service" count={6} /> : f.results.length === 0 ? (
              <Stack alignItems="center" className="th-pop" sx={{ py: 10, color: fg.secondary }}><Search24Regular style={{ fontSize: 56 }} /><Typography sx={{ mt: 1, fontWeight: 800 }}>No services match your filters yet</Typography></Stack>
            ) : (
              <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", xl: "repeat(3, 1fr)" } }}>
                {f.results.map((s, i) => <Reveal key={s.id} delay={(i % 3) * 70}><ServiceCard service={s} /></Reveal>)}
              </Box>
            )}
          </Box>
        </Box>
      </Container>
      <CtaBand title="Are you a pro?" text="List your service free and get booked by customers who pay safely through escrow." actions={[{ label: "Start offering services", to: "/sell", primary: true }]} />
    </Box>
  );
}
