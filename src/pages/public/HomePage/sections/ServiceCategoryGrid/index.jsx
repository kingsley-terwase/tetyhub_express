import { useMemo } from "react";
import { Box, Typography } from "@mui/material";
import { ArrowRight24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { SectionBar, SmartImage } from "@/components/market";
import { Reveal } from "@/components/brand";
import { useServices } from "@/Hooks/publicServices";
import { palette, radius, typefaces } from "@/lib/theme";

/** Photo tiles — one per service category found in GET /services. */
export default function ServiceCategoryGrid() {
  const navigate = useNavigate();
  const { services } = useServices();
  const tiles = useMemo(() => {
    const map = new Map();
    services.forEach((s) => { if (!s.category) return; const t = map.get(s.category) ?? { id: s.category, label: s.categoryName, image: s.image, count: 0 }; t.count += 1; map.set(s.category, t); });
    return [...map.values()].slice(0, 12);
  }, [services]);
  if (!tiles.length) return null;
  return (
    <Box>
      <SectionBar title="Services for every need" subtitle="From the weekly clean to the big day" to="/services" />
      <Box sx={{ display: "grid", gap: 2, px: { xs: 2, md: 3 }, gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" } }}>
        {tiles.map((t, i) => (
          <Reveal key={t.id} delay={(i % 4) * 70}>
            <Box onClick={() => navigate(`/services?category=${t.id}`)} className="th-zoom th-lift" sx={{ position: "relative", overflow: "hidden", cursor: "pointer", borderRadius: radius[8], "&:hover .arrow": { opacity: 1, transform: "none" } }}>
              <SmartImage src={t.image} alt={t.label} ratio="4 / 3" />
              <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 35%, rgba(7,19,39,.88))" }} />
              <Box sx={{ position: "absolute", left: 14, right: 14, bottom: 12, color: "#fff" }}>
                <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: { xs: 15, md: 18 }, lineHeight: 1.2 }}>{t.label}</Typography>
                <Typography sx={{ fontSize: 12.5, opacity: 0.85 }}>{t.count} pro{t.count === 1 ? "" : "s"}</Typography>
              </Box>
              <Box className="arrow" sx={{ position: "absolute", top: 12, right: 12, width: 34, height: 34, borderRadius: "50%", display: "grid", placeItems: "center", color: "#fff", backgroundColor: palette.accent, opacity: 0, transform: "translateX(-8px)", transition: "all .3s" }}><ArrowRight24Regular style={{ fontSize: 18 }} /></Box>
            </Box>
          </Reveal>
        ))}
      </Box>
    </Box>
  );
}
