import { Box, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Container } from "@/components/brand";
import { Rail, SectionBar, ServiceCard, SmartImage } from "@/components/market";
import { DetailSkeleton } from "@/components/skeletons";
import { useServices } from "@/Hooks/publicServices";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";
import BookingCard from "./BookingCard";
import DetailTabs from "./DetailTabs";
import ProviderBox from "./ProviderBox";
import { useServiceDetailPage } from "./useServiceDetail";

export default function ServiceDetailPage() {
  const navigate = useNavigate();
  const { bg, fg } = useColor();
  const { loading, notFound, service } = useServiceDetailPage();
  const all = useServices();
  if (loading) return <DetailSkeleton />;
  if (notFound || !service) {
    return (
      <Stack alignItems="center" className="th-pop" sx={{ py: 14, textAlign: "center" }}>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 26, color: fg.primary }}>This service isn't available</Typography>
        <Box component="button" type="button" onClick={() => navigate("/services")} sx={{ mt: 2.5, px: 3.5, py: 1.3, cursor: "pointer", border: 0, borderRadius: 99, fontFamily: typefaces.display, fontWeight: 800, color: "#fff", backgroundColor: palette.primary }}>Browse services</Box>
      </Stack>
    );
  }
  const related = all.services.filter((x) => x.category === service.category && x.id !== service.id);

  return (
    <Box sx={{ backgroundColor: bg.dashboard, pb: 8 }}>
      <Container sx={{ maxWidth: 1300, pt: 3 }}>
        <Typography sx={{ mb: 2, fontSize: 13.5, color: fg.tertiary }}>Services › {service.categoryName ?? "All"} › <strong style={{ color: "inherit" }}>{service.title}</strong></Typography>
        <Box sx={{ display: "grid", gap: 4, alignItems: "start", gridTemplateColumns: { xs: "1fr", lg: "1fr 400px" } }}>
          <Stack gap={3} key={service.id} className="th-slide-up">
            <SmartImage src={service.image} alt={service.title} ratio="16 / 8" sx={{ borderRadius: radius[10] }} />
            <Typography component="h1" sx={{ fontFamily: typefaces.display, fontWeight: 900, letterSpacing: "-0.025em", lineHeight: 1.15, fontSize: { xs: 28, md: 38 }, color: fg.primary }}>{service.title}</Typography>
            <ProviderBox service={service} />
            <DetailTabs service={service} />
          </Stack>
          <Box sx={{ position: { lg: "sticky" }, top: { lg: 150 } }}><BookingCard key={service.id} service={service} /></Box>
        </Box>
      </Container>
      {related.length > 0 && (
        <Container sx={{ maxWidth: 1300, pt: 6, px: 0 }}>
          <SectionBar title="More like this" to="/services" />
          <Rail>{related.map((s) => <ServiceCard key={s.id} service={s} width={285} />)}</Rail>
        </Container>
      )}
    </Box>
  );
}
