import { Box, Stack, Typography } from "@mui/material";
import { ArrowRight24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";

/**
 * Jumia-style section header. `tone="solid"` paints a full-width coloured band
 * (flash sales); default is a clean title row with a "See all" link.
 */
export default function SectionBar({ title, subtitle, to, linkLabel = "See all", right, tone = "plain", bandColor }) {
  const { fg } = useColor();
  const navigate = useNavigate();
  const solid = tone === "solid";
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" gap={2} flexWrap="wrap"
      sx={{ px: { xs: 2, md: 3 }, py: 1.75, borderRadius: solid ? `${radius[8]} ${radius[8]} 0 0` : 0, color: solid ? "#fff" : fg.primary, backgroundColor: solid ? bandColor : "transparent" }}>
      <Stack direction="row" alignItems="center" gap={2} flexWrap="wrap">
        <Box sx={{ pl: solid ? 0 : 1.75, position: "relative", "&::before": solid ? undefined : { content: '""', position: "absolute", left: 0, top: 4, bottom: 4, width: 5, borderRadius: 3, background: `linear-gradient(180deg, ${palette.accent}, ${palette.primary})` } }}>
          <Typography component="h2" sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: { xs: 20, md: 26 }, letterSpacing: "-0.02em", lineHeight: 1.15 }}>{title}</Typography>
          {subtitle && <Typography sx={{ fontSize: 13.5, opacity: 0.8 }}>{subtitle}</Typography>}
        </Box>
        {right}
      </Stack>
      {to && (
        <Box component="button" type="button" onClick={() => navigate(to)}
          sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 2, py: 0.9, cursor: "pointer", border: solid ? 0 : `1.5px solid ${palette.primary}`, borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, fontSize: 14, color: solid ? bandColor : palette.primary, backgroundColor: solid ? "#fff" : "transparent", transition: "all .2s", "&:hover": { transform: "translateX(3px)" } }}>
          {linkLabel} <ArrowRight24Regular style={{ fontSize: 18 }} />
        </Box>
      )}
    </Stack>
  );
}
