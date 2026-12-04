import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import { useColor } from "@/contexts/color";

// The same logo files the site headers use.
const LOGO = { light: "/tetyhub-wordmark.png", dark: "/tetyhub-wordmark-light.png" };

/**
 * Logo-only loader: the TetyHub logo gently breathing on the page background.
 * No bar, no messages, no blur. `show` toggles it; it fades out and calls `onHidden`.
 * `tagline` / `progress` are still accepted by existing callers but intentionally not displayed
 * (the tagline is kept as the screen-reader label).
 */
export default function AppLoader({ show = true, onHidden, tagline }) {
  const { theme, bg } = useColor();
  const dark = theme === "dark";
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(show);

  useEffect(() => {
    if (!show && mounted) {
      setExiting(true);
      const t = setTimeout(() => { setMounted(false); onHidden?.(); }, 320);
      return () => clearTimeout(t);
    }
    if (show) { setMounted(true); setExiting(false); }
    return undefined;
  }, [show]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!mounted) return null;

  return (
    <Box role="status" aria-live="polite" aria-label={tagline ?? "Loading"} sx={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", px: 2, boxSizing: "border-box", backgroundColor: bg?.primary ?? (dark ? "#0b1220" : "#fff"), opacity: exiting ? 0 : 1, transition: "opacity .32s ease", pointerEvents: exiting ? "none" : "auto" }}>
      <Box component="img" className="th-loader-logo" src={dark ? LOGO.dark : LOGO.light} alt="TetyHub" draggable={false} sx={{ display: "block", height: { xs: 44, sm: 56, md: 64 }, width: "auto", maxWidth: "80vw", userSelect: "none" }} />
    </Box>
  );
}
