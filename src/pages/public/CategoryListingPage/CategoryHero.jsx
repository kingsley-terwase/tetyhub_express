import { Box, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Container } from "@/components/brand";
import { alpha } from "@/config/brand";
import { gradients, palette, radius, typefaces } from "@/lib/theme";

/** Animated category banner with breadcrumb and subcategory chips. */
export default function CategoryHero({ category, subs, subcategory, count, onSub, loading }) {
  const navigate = useNavigate();
  return (
    <Box sx={{ px: { xs: 1.5, md: 3 }, pt: 2 }}>
      <Box className="th-gradient-animate" sx={{ position: "relative", overflow: "hidden", borderRadius: radius[8], color: "#fff", background: gradients.brand, py: { xs: 4, md: 6 } }}>
        <Box aria-hidden className="th-float-slow" sx={{ position: "absolute", right: -60, top: -80, width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, ${alpha(palette.accent, 0.5)}, transparent 70%)` }} />
        <Container sx={{ position: "relative", maxWidth: 1400 }}>
          <Typography sx={{ fontSize: 13.5, opacity: 0.85 }}>
            <Box component="span" onClick={() => navigate("/")} sx={{ cursor: "pointer", "&:hover": { textDecoration: "underline" } }}>Home</Box> › <Box component="span" onClick={() => navigate("/categories")} sx={{ cursor: "pointer", "&:hover": { textDecoration: "underline" } }}>Categories</Box>{category && <> › {category.name}</>}
          </Typography>
          <Typography component="h1" className="th-slide-up" sx={{ mt: 1, fontFamily: typefaces.display, fontWeight: 900, letterSpacing: "-0.03em", fontSize: { xs: 30, md: 46 } }}>
            {loading ? "Loading…" : subcategory?.name ?? category?.name ?? "All products"}
          </Typography>
          {count !== null && <Typography sx={{ mt: 0.5, opacity: 0.85 }}>{count} product{count === 1 ? "" : "s"} on this page</Typography>}
          {subs.length > 0 && (
            <Stack direction="row" gap={1} className="th-hide-scroll" sx={{ mt: 2.5, overflowX: "auto", pb: 0.5 }}>
              {[{ slug: null, name: "All" }, ...subs].map((s) => {
                const on = (s.slug ?? null) === (subcategory?.slug ?? null);
                return <Box key={s.slug ?? "all"} component="button" type="button" onClick={() => onSub(s.slug)} sx={{ flexShrink: 0, px: 1.75, py: 0.7, cursor: "pointer", borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, fontSize: 13.5, color: on ? "#0B1B33" : "#fff", backgroundColor: on ? palette.accent : "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.3)", transition: "all .2s", "&:hover": { transform: "translateY(-2px)" } }}>{s.name}</Box>;
              })}
            </Stack>
          )}
        </Container>
      </Box>
    </Box>
  );
}
