import { Box, Typography } from "@mui/material";
import { Container } from "@/components/brand";
import { alpha } from "@/config/brand";
import { gradients, palette, radius, typefaces } from "@/lib/theme";

/** Animated gradient hero used by every marketing page. */
export default function PageHero({ eyebrow, title, accent, subtitle, children, align = "center" }) {
  return (
    <Box sx={{ px: { xs: 1.5, md: 3 }, pt: 2 }}>
      <Box className="th-gradient-animate" sx={{ position: "relative", overflow: "hidden", borderRadius: radius[10], color: "#fff", background: gradients.brand, py: { xs: 7, md: 10 }, textAlign: align }}>
        <Box aria-hidden className="th-float-slow" sx={{ position: "absolute", top: -90, right: -60, width: 320, height: 320, borderRadius: "50%", background: `radial-gradient(circle, ${alpha(palette.accent, 0.5)}, transparent 70%)` }} />
        <Box aria-hidden className="th-float" sx={{ position: "absolute", bottom: -80, left: -50, width: 260, height: 260, borderRadius: "50%", background: `radial-gradient(circle, ${alpha("#FFFFFF", 0.18)}, transparent 70%)` }} />
        <Container sx={{ position: "relative" }}>
          {eyebrow && <Box className="th-slide-up" sx={{ display: "inline-block", mb: 2, px: 1.75, py: 0.5, borderRadius: radius.full, fontSize: 12.5, fontWeight: 900, letterSpacing: ".08em", textTransform: "uppercase", backgroundColor: palette.accent }}>{eyebrow}</Box>}
          <Typography component="h1" className="th-slide-up" sx={{ animationDelay: ".08s", fontFamily: typefaces.display, fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.05, fontSize: { xs: 36, md: 58 } }}>
            {title} {accent && <Box component="span" sx={{ color: palette.accent }}>{accent}</Box>}
          </Typography>
          {subtitle && <Typography className="th-slide-up" sx={{ animationDelay: ".16s", mt: 2.5, mx: align === "center" ? "auto" : 0, maxWidth: 640, fontSize: { xs: 16, md: 19 }, lineHeight: 1.65, opacity: 0.9 }}>{subtitle}</Typography>}
          {children && <Box className="th-slide-up" sx={{ animationDelay: ".24s", mt: 4 }}>{children}</Box>}
        </Container>
      </Box>
    </Box>
  );
}
