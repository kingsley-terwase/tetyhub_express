import { Box, Stack } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { useColor } from "@/contexts/color";
import { palette, typefaces } from "@/lib/theme";
import CategoriesMenu from "./CategoriesMenu";
import { NAV_LINKS } from "./data";

/** Second header row: all-categories mega menu + primary links with animated underline. */
export default function CategoryNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { fg, border } = useColor();

  return (
    <Box sx={{ display: { xs: "none", md: "block" }, borderTop: `1px solid ${border.secondary}` }}>
      <Stack direction="row" alignItems="center" gap={1} sx={{ maxWidth: 1400, mx: "auto", px: { md: 4 }, height: 48 }}>
        <CategoriesMenu />
        {NAV_LINKS.map((l) => {
          const active = pathname === l.href;
          return (
            <Box key={l.href} component="a" href={l.href} onClick={(e) => { e.preventDefault(); navigate(l.href); }}
              sx={{ position: "relative", display: "flex", alignItems: "center", gap: 0.75, px: 1.75, height: "100%", textDecoration: "none", fontFamily: typefaces.display, fontWeight: 800, fontSize: 14, color: active ? palette.primary : fg.primary,
                "&::after": { content: '""', position: "absolute", left: 14, right: 14, bottom: 0, height: 3, borderRadius: 3, backgroundColor: palette.accent, transform: active ? "scaleX(1)" : "scaleX(0)", transition: "transform .25s ease" },
                "&:hover::after": { transform: "scaleX(1)" }, "&:hover": { color: palette.primary } }}>
              {l.label}
              {l.badge && <Box component="span" className="th-blink" sx={{ px: 0.7, py: 0.1, borderRadius: 1, fontSize: 10, fontWeight: 900, color: "#fff", backgroundColor: palette.hot }}>{l.badge}</Box>}
            </Box>
          );
        })}
      </Stack>
    </Box>
  );
}
