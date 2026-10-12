import { useMemo, useState } from "react";
import { Box } from "@mui/material";
import { Rail, SectionBar, ServiceCard } from "@/components/market";
import { useColor } from "@/contexts/color";
import { alpha } from "@/config/brand";
import { palette, radius } from "@/lib/theme";
import { SERVICES, SERVICE_CATEGORIES } from "@/pages/public/ServicesPage/data";
import CategoryTabs from "./CategoryTabs";

/** "Book trusted pros": services woven into the marketplace with category tabs. */
export default function ServicesBand() {
  const { bg, border } = useColor();
  const [cat, setCat] = useState("all");
  const items = useMemo(() => (cat === "all" ? SERVICES : SERVICES.filter((s) => s.category === cat)), [cat]);

  return (
    <Box sx={{ borderRadius: radius[8], border: `1px solid ${border.secondary}`, backgroundImage: `linear-gradient(180deg, ${alpha(palette.accent, 0.1)}, ${bg.tertiary} 55%)`, overflow: "hidden" }}>
      <SectionBar title="Book trusted pros" subtitle="Fixed prices · verified providers · money protected" to="/services" linkLabel="All services" />
      <CategoryTabs categories={SERVICE_CATEGORIES} value={cat} onChange={setCat} />
      <Rail key={cat} sx={{ pb: 2 }}>
        {items.map((s, i) => (
          <Box key={s.id} className="th-slide-up" sx={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}><ServiceCard service={s} width={285} /></Box>
        ))}
      </Rail>
    </Box>
  );
}
