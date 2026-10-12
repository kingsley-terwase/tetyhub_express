import { Box, Typography } from "@mui/material";
import { palette, radius } from "@/lib/theme";
import { alpha } from "@/config/brand";

/** "Only 5 left" urgency bar — shown when stock is low (≤ 20). */
export default function StockBar({ stock }) {
  if (stock == null || stock > 20) return <Box sx={{ minHeight: 24 }} />;
  const pct = Math.max(8, Math.min(100, (stock / 20) * 100));
  return (
    <Box sx={{ minHeight: 24 }}>
      <Typography sx={{ fontSize: 11.5, fontWeight: 700, color: palette.hot }}>{stock} left</Typography>
      <Box sx={{ mt: 0.4, height: 5, borderRadius: radius.full, backgroundColor: alpha(palette.hot, 0.15) }}>
        <Box sx={{ width: `${pct}%`, height: "100%", borderRadius: radius.full, backgroundColor: palette.hot }} />
      </Box>
    </Box>
  );
}
