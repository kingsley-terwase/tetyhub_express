// @ts-nocheck
import { useColor } from "@/contexts/color";
import { Box } from "@mui/material";

// Slim progress bar — verification completeness, usage caps, quota bars.
export function ProgressBar({ value, max = 100, accent }) {
  const { border, main } = useColor();
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <Box
      sx={{
        width: "100%",
        height: 5,
        borderRadius: 999,
        backgroundColor: border.primary,
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          width: `${pct}%`,
          height: "100%",
          backgroundColor: accent ?? main.primary,
          borderRadius: 999,
          transition: "width 0.3s ease",
        }}
      />
    </Box>
  );
}

export default ProgressBar;
