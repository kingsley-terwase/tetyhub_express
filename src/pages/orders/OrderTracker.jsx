import { Box, Stack, Typography } from "@mui/material";
import { Checkmark16Filled } from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { palette } from "@/lib/theme";
import { stageOf } from "./orderLib";

const STAGES = ["Placed", "Processing", "Shipped", "Delivered"];

/** Horizontal progress: Placed → Processing → Shipped → Delivered. */
export default function OrderTracker({ status }) {
  const { fg, border } = useColor();
  const at = stageOf(status);
  if (at === -1) return <Typography sx={{ color: palette.danger, fontWeight: 700 }}>This order was {String(status).toLowerCase()}.</Typography>;
  return (
    <Stack direction="row" alignItems="flex-start">
      {STAGES.map((label, i) => {
        const done = i <= at;
        return (
          <Stack key={label} direction="row" alignItems="flex-start" sx={{ flex: i === STAGES.length - 1 ? "0 0 auto" : 1 }}>
            <Stack alignItems="center" gap={0.75} sx={{ minWidth: 64 }}>
              <Box sx={{ width: 28, height: 28, borderRadius: "50%", display: "grid", placeItems: "center", color: "#fff", backgroundColor: done ? palette.primary : "transparent", border: `2px solid ${done ? palette.primary : border.primary}`, boxShadow: i === at ? `0 0 0 5px ${palette.primary}22` : "none" }}>{done && <Checkmark16Filled />}</Box>
              <Typography sx={{ fontSize: 12.5, fontWeight: i === at ? 800 : 600, color: done ? fg.primary : fg.tertiary, textAlign: "center" }}>{label}</Typography>
            </Stack>
            {i < STAGES.length - 1 && <Box sx={{ flexGrow: 1, height: 2, mt: "13px", backgroundColor: i < at ? palette.primary : border.primary }} />}
          </Stack>
        );
      })}
    </Stack>
  );
}
