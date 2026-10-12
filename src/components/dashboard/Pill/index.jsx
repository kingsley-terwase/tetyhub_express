import { Box } from "@mui/material";
import { radius } from "@/lib/theme";
import { useTone } from "../lib";

/* ─────────────────────────────── Pill ─────────────────────────────── */

function Pill({ tone = "neutral", children, dot = false, sx }) {
  const t = useTone(tone);
  return (
    <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 1.25, py: 0.4, borderRadius: radius.full, fontSize: 12, fontWeight: 700, lineHeight: 1.2, whiteSpace: "nowrap", color: t.primary, backgroundColor: t.secondary, ...sx }}>
      {dot && <Box sx={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: t.primary }} />}
      {children}
    </Box>
  );
}

export default Pill;
