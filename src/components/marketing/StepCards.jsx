import { Box, Typography } from "@mui/material";
import { Reveal } from "@/components/brand";
import { useColor } from "@/contexts/color";
import { alpha } from "@/config/brand";
import { palette, radius, shadowColors, typefaces } from "@/lib/theme";

/** Numbered step cards. steps: [{ icon, title, body }] */
export default function StepCards({ steps, columns = 4 }) {
  const { bg, fg, border, theme } = useColor();
  return (
    <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: `repeat(${columns}, 1fr)` } }}>
      {steps.map((s, i) => {
        const Icon = s.icon;
        return (
          <Reveal key={s.title} delay={i * 80} sx={{ height: "100%" }}>
            <Box className="th-lift" sx={{ position: "relative", height: "100%", p: 3, borderRadius: radius[8], border: `1px solid ${border.primary}`, backgroundColor: bg.tertiary, "&:hover": { boxShadow: shadowColors[theme].lg } }}>
              <Typography sx={{ position: "absolute", top: 12, right: 20, fontFamily: typefaces.display, fontWeight: 900, fontSize: 48, lineHeight: 1, color: alpha(palette.primary, 0.1) }}>{i + 1}</Typography>
              <Box sx={{ width: 52, height: 52, borderRadius: radius[6], display: "grid", placeItems: "center", color: "#fff", backgroundColor: palette.primary }}>{Icon && <Icon style={{ fontSize: 26 }} />}</Box>
              <Typography sx={{ mt: 2.5, fontFamily: typefaces.display, fontWeight: 900, fontSize: 18, color: fg.primary }}>{s.title}</Typography>
              <Typography sx={{ mt: 1, fontSize: 14.5, lineHeight: 1.65, color: fg.secondary }}>{s.body}</Typography>
            </Box>
          </Reveal>
        );
      })}
    </Box>
  );
}
