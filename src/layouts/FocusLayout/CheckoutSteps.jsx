import { Box, Stack, Typography } from "@mui/material";
import { Checkmark16Filled } from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { palette, typefaces } from "@/lib/theme";
import { STEPS } from "./steps";

/** Cart → Checkout → Confirmation. Finished steps are clickable (except once the order is placed). */
export default function CheckoutSteps({ current, onGo }) {
  const { fg, border } = useColor();
  return (
    <Stack direction="row" alignItems="center" gap={1.25} sx={{ flexWrap: "nowrap", whiteSpace: "nowrap" }}>
      {STEPS.map((s, i) => {
        const done = i < current;
        const active = i === current;
        const clickable = done && current < STEPS.length - 1;
        return (
          <Stack key={s.path} direction="row" alignItems="center" gap={1.25}>
            <Stack direction="row" alignItems="center" gap={0.9} onClick={clickable ? () => onGo(s.path) : undefined} sx={{ cursor: clickable ? "pointer" : "default", flexShrink: 0 }}>
              <Box sx={{ width: 26, height: 26, borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 12.5, fontWeight: 800, fontFamily: typefaces.display, color: done || active ? "#fff" : fg.tertiary, backgroundColor: done ? palette.success : active ? palette.primary : "transparent", border: `2px solid ${done ? palette.success : active ? palette.primary : border.primary}` }}>
                {done ? <Checkmark16Filled /> : i + 1}
              </Box>
              <Typography sx={{ fontFamily: typefaces.display, fontWeight: active ? 800 : 600, whiteSpace: "nowrap", fontSize: 14, color: active ? fg.primary : fg.secondary, "&:hover": clickable ? { color: palette.primary } : undefined }}>{s.label}</Typography>
            </Stack>
            {i < STEPS.length - 1 && <Box sx={{ width: { md: 20, lg: 40, xl: 64 }, height: 2, borderRadius: 2, backgroundColor: i < current ? palette.success : border.primary }} />}
          </Stack>
        );
      })}
    </Stack>
  );
}
