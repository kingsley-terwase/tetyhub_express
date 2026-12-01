import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Reveal } from "@/components/brand";
import { useColor } from "@/contexts/color";
import { alpha } from "@/config/brand";
import { palette, radius, typefaces } from "@/lib/theme";
import { TOPICS } from "./data";

/** Quick-help topic cards — each links to the most useful self-service page. */
export default function TopicCards({ onTicket }) {
  const navigate = useNavigate();
  const { bg, fg, border } = useColor();
  return (
    <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" } }}>
      {TOPICS.map(({ icon: Icon, title, body, to, category }, i) => (
        <Reveal key={title} delay={i * 70} sx={{ height: "100%" }}>
          <Box className="th-lift" onClick={() => navigate(to)} sx={{ height: "100%", p: 3, cursor: "pointer", borderRadius: radius[8], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}`, "&:hover .ico": { transform: "scale(1.15) rotate(-6deg)", backgroundColor: palette.accent, color: "#fff" } }}>
            <Box className="ico" sx={{ width: 54, height: 54, mb: 2, borderRadius: radius[6], display: "grid", placeItems: "center", color: palette.primary, backgroundColor: alpha(palette.primary, 0.1), transition: "all .3s cubic-bezier(.2,.9,.3,1.4)" }}><Icon style={{ fontSize: 28 }} /></Box>
            <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 18, color: fg.primary }}>{title}</Typography>
            <Typography sx={{ mt: 0.75, fontSize: 14.5, lineHeight: 1.6, color: fg.secondary }}>{body}</Typography>
            <Box component="button" type="button" onClick={(e) => { e.stopPropagation(); onTicket(category); }} sx={{ mt: 2, p: 0, border: 0, background: "none", cursor: "pointer", fontFamily: typefaces.display, fontWeight: 800, fontSize: 14, color: palette.primary, "&:hover": { textDecoration: "underline" } }}>Still stuck? Open a ticket →</Box>
          </Box>
        </Reveal>
      ))}
    </Box>
  );
}
