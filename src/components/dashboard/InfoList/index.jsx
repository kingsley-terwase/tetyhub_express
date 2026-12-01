import { useColor } from "@/contexts/color";
import { Box, Typography } from "@mui/material";

/* ───────────────────────────── InfoList ───────────────────────────── */

/** Label / value grid for detail screens. items: [{ label, value }] — empty values are skipped. */
export function InfoList({ items = [], columns = 2 }) {
  const { fg } = useColor();
  const shown = items.filter((i) => i && i.value !== undefined && i.value !== null && i.value !== "");
  return (
    <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: `repeat(${columns}, minmax(0, 1fr))` } }}>
      {shown.map((i) => (
        <Box key={i.label} sx={{ minWidth: 0 }}>
          <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: fg.tertiary }}>{i.label}</Typography>
          <Box sx={{ mt: 0.25, fontSize: 14.5, color: fg.primary, wordBreak: "break-word" }}>{i.value}</Box>
        </Box>
      ))}
    </Box>
  );
}

export default InfoList;
