import { Box } from "@mui/material";
import { alpha } from "@/config/brand";
import { palette, radius, typefaces } from "@/lib/theme";

/** Scrollable pill tabs: All + every service category. */
export default function CategoryTabs({ categories, value, onChange }) {
  const tabs = [{ id: "all", label: "All services" }, ...categories];
  return (
    <Box className="th-hide-scroll" sx={{ display: "flex", gap: 1, overflowX: "auto", px: { xs: 2, md: 3 }, pb: 1.5 }}>
      {tabs.map((t) => {
        const on = t.id === value;
        return (
          <Box key={t.id} component="button" type="button" onClick={() => onChange(t.id)}
            sx={{ flexShrink: 0, px: 2, py: 0.9, cursor: "pointer", borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, fontSize: 13.5, color: on ? "#fff" : palette.primary, backgroundColor: on ? palette.primary : "transparent", border: `1.5px solid ${on ? palette.primary : alpha(palette.primary, 0.35)}`, transition: "all .2s", "&:hover": { backgroundColor: on ? palette.primary : alpha(palette.primary, 0.08), transform: "translateY(-2px)" } }}>
            {t.label}
          </Box>
        );
      })}
    </Box>
  );
}
