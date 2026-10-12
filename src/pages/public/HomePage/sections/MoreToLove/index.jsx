import { useState } from "react";
import { Box } from "@mui/material";
import { ProductCard, SectionBar } from "@/components/market";
import { palette, radius, typefaces } from "@/lib/theme";

const STEP = 12;

/** Endless-feel grid: reveals more products on demand. */
export default function MoreToLove({ products }) {
  const [shown, setShown] = useState(STEP);
  if (!products.length) return null;
  return (
    <Box>
      <SectionBar title="More to love" subtitle="Picked from everything on TetyHub" />
      <Box sx={{ display: "grid", gap: { xs: 1.5, md: 2 }, px: { xs: 2, md: 3 }, gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", md: "repeat(4, 1fr)", lg: "repeat(6, 1fr)" } }}>
        {products.slice(0, shown).map((p, i) => (
          <Box key={p.id} className="th-slide-up" sx={{ animationDelay: `${(i % STEP) * 40}ms` }}><ProductCard product={p} /></Box>
        ))}
      </Box>
      {shown < products.length && (
        <Box sx={{ textAlign: "center", mt: 3 }}>
          <Box component="button" type="button" onClick={() => setShown((n) => n + STEP)} sx={{ px: 4, py: 1.4, cursor: "pointer", border: `2px solid ${palette.primary}`, borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 900, fontSize: 15, color: palette.primary, backgroundColor: "transparent", transition: "all .25s", "&:hover": { color: "#fff", backgroundColor: palette.primary, transform: "translateY(-3px)" } }}>Show more</Box>
        </Box>
      )}
    </Box>
  );
}
