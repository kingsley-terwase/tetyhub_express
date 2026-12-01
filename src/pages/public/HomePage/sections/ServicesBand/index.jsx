import { useMemo, useState } from "react";
import { Box } from "@mui/material";
import { Rail, SectionBar, ServiceCard } from "@/components/market";
import { ServiceCardSkeleton } from "@/components/skeletons";
import { useServices } from "@/Hooks/publicServices";
import { useColor } from "@/contexts/color";
import { alpha } from "@/config/brand";
import { palette, radius } from "@/lib/theme";
import CategoryTabs from "./CategoryTabs";

/** "Book trusted pros": live services (GET /services) with category tabs. */
export default function ServicesBand() {
  const { bg, border } = useColor();
  const { services, loading } = useServices();
  const [cat, setCat] = useState("all");
  const categories = useMemo(() => [...new Map(services.map((s) => [s.category, s.categoryName])).entries()].filter(([id]) => id).map(([id, label]) => ({ id, label })), [services]);
  const items = useMemo(() => (cat === "all" ? services : services.filter((s) => s.category === cat)).slice(0, 16), [cat, services]);
  if (!loading && !services.length) return null;

  return (
    <Box sx={{ borderRadius: radius[8], border: `1px solid ${border.secondary}`, backgroundImage: `linear-gradient(180deg, ${alpha(palette.accent, 0.12)}, ${bg.tertiary} 55%)`, overflow: "hidden" }}>
      <SectionBar title="Book trusted pros" subtitle="Fixed prices · verified providers · money protected" to="/services" linkLabel="All services" />
      {!loading && <CategoryTabs categories={categories} value={cat} onChange={setCat} />}
      <Rail key={cat} sx={{ pb: 2 }}>
        {loading ? Array.from({ length: 5 }).map((_, i) => <ServiceCardSkeleton key={i} width={285} />) : items.map((s, i) => <Box key={s.id} className="th-slide-up" sx={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}><ServiceCard service={s} width={285} /></Box>)}
      </Rail>
    </Box>
  );
}
