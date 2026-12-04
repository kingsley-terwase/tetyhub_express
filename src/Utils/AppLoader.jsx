import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { keyframes } from "@mui/material/styles";
import { useColor } from "@/contexts/color";
import { alpha } from "@/config/brand";
import { palette, typefaces } from "@/lib/theme";

const DEFAULT_TAGLINE = "Shop it. Book it. Love it.";
const ICON = "/tetyhub-logo.png";

const spin = keyframes`to { transform: rotate(360deg) }`;
const breathe = keyframes`0%,100% { transform: scale(.96) } 50% { transform: scale(1.04) }`;
const glow = keyframes`0%,100% { opacity: .5; transform: scale(.9) } 50% { opacity: 1; transform: scale(1.12) }`;
const blurIn = keyframes`from { opacity: 0; filter: blur(8px); letter-spacing: .14em } to { opacity: 1; filter: blur(0); letter-spacing: .02em }`;

/**
 * Loading overlay: the TetyHub logo inside a spinning ring, over a frosted, see-through backdrop
 * (the page stays visible but blurred). The text eases in from a blur. `show` toggles it; it fades
 * out and calls `onHidden`. `progress` is accepted for compatibility and ignored.
 */
export default function AppLoader({ show = true, onHidden, tagline }) {
  const { theme, fg } = useColor();
  const dark = theme === "dark";
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(show);

  useEffect(() => {
    if (!show && mounted) {
      setExiting(true);
      const t = setTimeout(() => { setMounted(false); onHidden?.(); }, 180);
      return () => clearTimeout(t);
    }
    if (show) { setMounted(true); setExiting(false); }
    return undefined;
  }, [show]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!mounted) return null;
  const text = tagline ?? DEFAULT_TAGLINE;
  const blur = "blur(14px) saturate(1.2)";

  return (
    <Box role="status" aria-live="polite" sx={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2.5, px: 2, boxSizing: "border-box", pointerEvents: exiting ? "none" : "auto",
      // On exit the frosted layer is dropped at once (no blur left lingering over the page);
      // only the logo + text fade out.
      backgroundColor: exiting ? "transparent" : dark ? "rgba(6,10,20,0.45)" : "rgba(255,255,255,0.42)", backdropFilter: exiting ? "none" : blur, WebkitBackdropFilter: exiting ? "none" : blur,
      "& > *": { opacity: exiting ? 0 : 1, transition: "opacity .18s ease" } }}>
      <Box sx={{ position: "relative", width: { xs: 96, sm: 112 }, height: { xs: 96, sm: 112 }, display: "grid", placeItems: "center" }}>
        <Box sx={{ position: "absolute", inset: -14, borderRadius: "50%", background: `radial-gradient(closest-side, ${alpha(palette.primary, dark ? 0.5 : 0.3)}, transparent)`, filter: "blur(8px)", animation: `${glow} 2.2s ease-in-out infinite` }} />
        <Box sx={{ position: "absolute", inset: 0, borderRadius: "50%", border: `3px solid ${alpha(palette.primary, 0.16)}`, borderTopColor: palette.primary, borderRightColor: palette.accent ?? palette.primary, animation: `${spin} 1.1s linear infinite` }} />
        <Box component="img" src={ICON} alt="TetyHub" draggable={false} sx={{ position: "relative", width: "66%", height: "66%", objectFit: "contain", userSelect: "none", animation: `${breathe} 2s ease-in-out infinite` }} />
      </Box>
      <Typography key={text} sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: { xs: 13.5, sm: 15 }, color: fg.secondary, textAlign: "center", maxWidth: "88vw", animation: `${blurIn} .7s ease-out both`, "@media (prefers-reduced-motion: reduce)": { animation: "none" } }}>
        {text}
      </Typography>
    </Box>
  );
}