import { useMemo } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { useLocation, useParams } from "react-router-dom";
import { Container } from "@/components/brand";
import { Rail, SectionBar, ServiceCard, SmartImage } from "@/components/market";
import { useColor } from "@/contexts/color";
import { radius, typefaces } from "@/lib/theme";
import { DEFAULT_SERVICE, SERVICES, SERVICE_CATEGORIES, buildServiceDetail } from "../data";
import BookingCard from "./BookingCard";
import DetailTabs from "./DetailTabs";
import ProviderBox from "./ProviderBox";

export default function ServiceDetailPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const { bg, fg } = useColor();
  const base = useMemo(() => SERVICES.find((s) => s.id === id) ?? state?.service ?? DEFAULT_SERVICE, [id, state]);
  const service = useMemo(() => buildServiceDetail(base), [base]);
  const related = SERVICES.filter((s) => s.category === service.category && s.id !== service.id);
  const category = SERVICE_CATEGORIES.find((c) => c.id === service.category);

  return (
    <Box sx={{ backgroundColor: bg.dashboard, pb: 8 }}>
      <Container sx={{ maxWidth: 1300, pt: 3 }}>
        <Typography sx={{ mb: 2, fontSize: 13.5, color: fg.tertiary }}>Services › {category?.label} › <strong style={{ color: "inherit" }}>{service.title}</strong></Typography>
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
