import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { Logo } from "@/components/brand";
import { alpha, identity, surfaces } from "@/config/brand";
import { palette, radius, typefaces } from "@/lib/theme";
import LoaderMark from "./LoaderMark";

const MESSAGES = ["Warming up the marketplace…", "Fetching the best deals…", "Lining up trusted pros…", "Almost there…"];

/**
 * Full-screen branded loader. `show` toggles it; it fades out gracefully and calls `onHidden`.
 * `progress` (0–100) switches the bar from indeterminate to determinate.
 */
export default function AppLoader({ show = true, progress, onHidden, tagline }) {
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(show);
  const [msg, setMsg] = useState(0);

  useEffect(() => {
    if (!show && mounted) {
      setExiting(true);
      const t = setTimeout(() => { setMounted(false); onHidden?.(); }, 520);
      return () => clearTimeout(t);
    }
    if (show) { setMounted(true); setExiting(false); }
    return undefined;
  }, [show]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const t = setInterval(() => setMsg((m) => (m + 1) % MESSAGES.length), 1800);
    return () => clearInterval(t);
  }, []);

  if (!mounted) return null;
  const determinate = typeof progress === "number";

  return (
    <Box role="status" aria-live="polite" sx={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, overflow: "hidden", backgroundColor: surfaces.light.page, backgroundImage: `radial-gradient(60% 50% at 20% 15%, ${alpha(palette.primary, 0.12)}, transparent 70%), radial-gradient(50% 50% at 85% 85%, ${alpha(palette.accent, 0.18)}, transparent 70%)`, opacity: exiting ? 0 : 1, transform: exiting ? "scale(1.04)" : "scale(1)", transition: "opacity .5s ease, transform .5s ease", pointerEvents: exiting ? "none" : "auto" }}>
      <LoaderMark />
      <Logo size={40} />
      <Box sx={{ width: 220, height: 6, borderRadius: radius.full, overflow: "hidden", backgroundColor: alpha(palette.primary, 0.12) }}>
        <Box sx={{ height: "100%", borderRadius: radius.full, background: `linear-gradient(90deg, ${palette.primary}, ${palette.accent})`, ...(determinate ? { width: `${Math.max(4, Math.min(100, progress))}%`, transition: "width .3s ease" } : { width: "38%", animation: "th-load-bar 1.3s ease-in-out infinite" }) }} />
      </Box>
      <Typography key={msg} className="th-slide-up" sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: 14.5, color: surfaces.light.textSecondary }}>
        {tagline ?? MESSAGES[msg]}
      </Typography>
      <Typography sx={{ position: "absolute", bottom: 24, fontSize: 12, color: surfaces.light.textTertiary }}>{identity.name} · {identity.tagline}</Typography>
    </Box>
  );
}
