import { useColor } from "@/contexts/color";
import { palette, radius } from "@/lib/theme";
import { Box } from "@mui/material";

/* ───────────────────────────── Meter ───────────────────────────── */

/** Progress bar versus a target. `higherIsBetter=false` flips the colour logic. */
export function Meter({ value, max = 100, target, higherIsBetter = true }) {
  const { fg, border } = useColor();
  const pct = Math.min(100, (value / max) * 100);
  const good = target === undefined ? true : higherIsBetter ? value >= target : value <= target;
  const color = good ? palette.success : palette.warning;
  return (
    <Box sx={{ position: "relative", height: 8, borderRadius: radius.full, backgroundColor: border.secondary }}>
      <Box sx={{ width: `${pct}%`, height: "100%", borderRadius: radius.full, backgroundColor: color, transition: "width .6s ease" }} />
      {target !== undefined && (
        <Box title={`Target ${target}`} sx={{ position: "absolute", top: -3, bottom: -3, left: `${Math.min(100, (target / max) * 100)}%`, width: 2, backgroundColor: fg.tertiary, borderRadius: 1 }} />
      )}
    </Box>
  );
}

export default Meter;
