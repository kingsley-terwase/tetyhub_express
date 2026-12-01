import { Box } from "@mui/material";
import { alpha } from "@/config/brand";
import { palette, radius } from "@/lib/theme";

/** The animated TetyHub bag: hops, glows and has an orbiting orange dot. */
export default function LoaderMark({ size = 112 }) {
  return (
    <Box sx={{ position: "relative", width: size * 1.7, height: size * 1.7, display: "grid", placeItems: "center" }}>
      <Box className="th-pulse-ring" sx={{ position: "absolute", width: size * 1.15, height: size * 1.15, borderRadius: "50%" }} />
      <Box aria-hidden sx={{ position: "absolute", inset: 0, borderRadius: "50%", border: `2px dashed ${alpha(palette.primary, 0.28)}`, animation: "th-orbit 6s linear infinite" }}>
        <Box sx={{ position: "absolute", top: -7, left: "50%", ml: "-7px", width: 14, height: 14, borderRadius: "50%", backgroundColor: palette.accent, boxShadow: `0 0 18px ${palette.accent}` }} />
      </Box>
      <Box aria-hidden sx={{ position: "absolute", inset: size * 0.16, borderRadius: "50%", border: `2px solid ${alpha(palette.accent, 0.35)}`, animation: "th-orbit 9s linear infinite reverse" }}>
        <Box sx={{ position: "absolute", bottom: -6, left: "50%", ml: "-6px", width: 12, height: 12, borderRadius: "50%", backgroundColor: palette.primary }} />
      </Box>
      <Box sx={{ width: size, height: size, p: 1.5, borderRadius: radius[10], backgroundColor: "#fff", boxShadow: `0 24px 50px -16px ${alpha(palette.primary, 0.5)}`, animation: "th-bag-hop 1.6s ease-in-out infinite", display: "grid", placeItems: "center" }}>
        <Box component="img" src="/tetyhub-logo.png" alt="TetyHub" draggable={false} sx={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </Box>
    </Box>
  );
}
