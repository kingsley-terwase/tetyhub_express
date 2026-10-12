import { Box, Stack, Typography } from "@mui/material";
import { ArrowRight24Regular, Cart24Regular, Wrench24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { alpha } from "@/config/brand";
import { palette, radius, typefaces } from "@/lib/theme";

const TILES = [
  { title: "Book a pro", text: "Verified providers", to: "/services", icon: Wrench24Regular, tone: palette.primary },
  { title: "Make money", text: "Sell on TetyHub", to: "/sell", icon: Cart24Regular, tone: palette.accent },
];

/** Two promo tiles to the right of the carousel. */
export default function SideTiles() {
  const navigate = useNavigate();
  return (
    <Stack gap={2} sx={{ display: { xs: "none", xl: "flex" }, height: 380 }}>
      {TILES.map(({ title, text, to, icon: Icon, tone }) => (
        <Box key={title} onClick={() => navigate(to)} className="th-lift"
          sx={{ position: "relative", flex: 1, overflow: "hidden", cursor: "pointer", p: 2.5, borderRadius: radius[8], color: "#fff", background: `linear-gradient(135deg, ${tone}, ${alpha(tone, 0.75)})`, "&:hover .big": { transform: "scale(1.15) rotate(-8deg)" } }}>
          <Icon className="big th-float-slow" style={{ position: "absolute", right: -10, bottom: -10, fontSize: 120, opacity: 0.22, transition: "transform .4s" }} />
          <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 24, lineHeight: 1.1 }}>{title}</Typography>
          <Typography sx={{ mt: 0.5, opacity: 0.9, fontWeight: 600 }}>{text}</Typography>
          <Box sx={{ mt: 2, display: "inline-flex", alignItems: "center", gap: 0.75, fontWeight: 800, fontSize: 14 }}>Explore <ArrowRight24Regular style={{ fontSize: 18 }} /></Box>
        </Box>
      ))}
    </Stack>
  );
}
