import { Box, Typography } from "@mui/material";
import { Cart24Regular, Headset24Regular, Money24Filled, Search24Regular, ShieldCheckmark24Regular, Wrench24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { alpha } from "@/config/brand";
import { palette, radius, typefaces } from "@/lib/theme";

const TILES = [
  { label: "Book services", sub: "Verified pros", to: "/services", icon: Wrench24Regular, tone: palette.primary },
  { label: "Today's deals", sub: "Up to 60% off", to: "/categories", icon: Cart24Regular, tone: palette.hot },
  { label: "Make money", sub: "Sell for free", to: "/sell", icon: Money24Filled, tone: palette.accent },
  { label: "Safe payments", sub: "Escrow protected", to: "/how-it-works", icon: ShieldCheckmark24Regular, tone: palette.success },
  { label: "Track order", sub: "Know where it is", to: "/track-order", icon: Search24Regular, tone: palette.violet },
  { label: "Get help", sub: "We're online", to: "/contact", icon: Headset24Regular, tone: palette.info },
];

/** Pastel shortcut tiles under the hero (like Jumia's promo row). */
export default function QuickTiles() {
  const navigate = useNavigate();
  return (
    <Box className="th-hide-scroll" sx={{ display: "flex", gap: 2, overflowX: "auto", py: 0.5, "& > *": { flexShrink: 0 } }}>
      {TILES.map(({ label, sub, to, icon: Icon, tone }, i) => (
        <Box key={label} onClick={() => navigate(to)} className="th-lift th-slide-up"
          sx={{ flex: { md: 1 }, minWidth: 168, animationDelay: `${i * 70}ms`, cursor: "pointer", p: 2, borderRadius: radius[8], background: `linear-gradient(145deg, ${alpha(tone, 0.16)}, ${alpha(tone, 0.04)})`, border: `1px solid ${alpha(tone, 0.25)}`, "&:hover .ico": { transform: "scale(1.18) rotate(-8deg)" } }}>
          <Box className="ico" sx={{ width: 52, height: 52, mb: 1.5, borderRadius: radius[6], display: "grid", placeItems: "center", color: "#fff", backgroundColor: tone, boxShadow: `0 12px 24px -10px ${tone}`, transition: "transform .3s cubic-bezier(.2,.9,.3,1.4)" }}><Icon style={{ fontSize: 26 }} /></Box>
          <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 15.5, lineHeight: 1.2 }}>{label}</Typography>
          <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: tone }}>{sub}</Typography>
        </Box>
      ))}
    </Box>
  );
}
