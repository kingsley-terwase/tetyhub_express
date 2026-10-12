import { Box, Typography } from "@mui/material";
import { Logo } from "@/components/brand";
import { identity } from "@/config/brand";
import { alpha } from "@/config/brand";
import { gradients, palette, radius, typefaces } from "@/lib/theme";
import { BUBBLES } from "./data";

/** Animated brand artwork shown beside the login / register forms. */
export default function BrandPanel() {
  return (
    <Box
      className="th-gradient-animate"
      sx={{
        position: "relative",
        overflow: "hidden",
        display: { xs: "none", md: "flex" },
        flexDirection: "column",
        justifyContent: "flex-end",
        p: 6,
        color: "#fff",
        background: gradients.brand,
      }}
    >
      <Box aria-hidden className="th-spin-slow" sx={{ position: "absolute", top: "-30%", right: "-30%", width: "90%", aspectRatio: "1", borderRadius: "50%", border: `2px dashed ${alpha("#FFFFFF", 0.2)}` }} />
      <Box aria-hidden sx={{ position: "absolute", bottom: "-20%", left: "-20%", width: "70%", aspectRatio: "1", borderRadius: "50%", background: `radial-gradient(circle, ${alpha(palette.accent, 0.4)} 0%, transparent 70%)` }} />

      {BUBBLES.map(({ icon: Icon, label, top, left, delay, size }) => (
        <Box
          key={label}
          className="th-float-slow"
          sx={{
            position: "absolute", top, left, width: size, height: size, borderRadius: radius[8],
            display: "grid", placeItems: "center", color: palette.primary, backgroundColor: "#fff",
            boxShadow: `0 18px 40px -12px ${alpha("#000000", 0.35)}`, animationDelay: `${delay}s`,
          }}
          title={label}
        >
          <Icon style={{ fontSize: size * 0.42 }} />
        </Box>
      ))}

      <Box sx={{ position: "relative" }}>
        <Logo inverse size={44} />
        <Typography sx={{ mt: 3, fontFamily: typefaces.display, fontWeight: 900, fontSize: 40, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
          {identity.tagline}
        </Typography>
        <Typography sx={{ mt: 1.5, maxWidth: 420, color: alpha("#FFFFFF", 0.85), lineHeight: 1.6 }}>
          One account for everything you buy, book and sell.
        </Typography>
      </Box>
    </Box>
  );
}
