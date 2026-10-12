// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useReveal, useCountUp } from "../../HomePage/Hooks";
import { Stack, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";

function StatItem({ stat }) {
  const { fg, main } = useColor();
  const { ref, isVisible } = useReveal();
  const value = useCountUp(stat.value, { duration: 1400, start: isVisible });

  return (
    <Stack ref={ref} alignItems="center" sx={{ flex: "1 1 140px" }}>
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: { xs: 26, md: 32 },
          fontWeight: 800,
          color: main.primary,
        }}
      >
        {value.toLocaleString()}
        {stat.suffix}
      </Typography>
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 13,
          color: fg.secondary,
          mt: 0.3,
          textAlign: "center",
        }}
      >
        {stat.label}
      </Typography>
    </Stack>
  );
}

export default StatItem;
