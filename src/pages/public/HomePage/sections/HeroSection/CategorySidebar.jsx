import { paths } from "@/lib/slug";
import { Box, Typography } from "@mui/material";
import { ChevronRight24Regular, Sparkle24Filled } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";

/** Left rail of the hero: services first, then the live product categories from GET /categories. */
export default function CategorySidebar({ categories }) {
  const navigate = useNavigate();
  const { bg, fg, border } = useColor();
  const row = (key, label, to, extra = {}) => (
    <Box key={key} onClick={() => navigate(to)} sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, py: 1.1, cursor: "pointer", fontSize: 14, fontWeight: 700, color: fg.primary, transition: "all .18s", "&:hover": { color: palette.primary, backgroundColor: bg.secondary, pl: 2.5, "& svg": { opacity: 1 } }, ...extra }}>
      <span>{label}</span><ChevronRight24Regular style={{ fontSize: 16, opacity: 0.35, transition: "opacity .2s" }} />
    </Box>
  );
  return (
    <Box sx={{ display: { xs: "none", lg: "block" }, height: 380, overflowY: "auto", py: 1, borderRadius: radius[8], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}` }} className="th-hide-scroll">
      <Typography sx={{ px: 2, py: 1, fontFamily: typefaces.display, fontWeight: 900, fontSize: 12, letterSpacing: ".1em", color: fg.tertiary }}>CATEGORIES</Typography>
      {row("services", <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 1, color: palette.accent }}><Sparkle24Filled style={{ fontSize: 18 }} /> Services · Book a pro</Box>, "/services")}
      {categories.slice(0, 11).map((c) => row(c.id, c.name, paths.category(c)))}
      {row("all", "See all categories", "/categories", { color: palette.primary })}
    </Box>
  );
}
