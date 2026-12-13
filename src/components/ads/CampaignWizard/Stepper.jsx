import { Box, Stack, Typography } from "@mui/material";
import { Checkmark16Filled } from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { palette } from "@/lib/theme";

/** A real sequence, so numbered. Finished steps can be clicked to go back. */
export default function Stepper({ steps, index, onGo }) {
  const { fg, border } = useColor();
  return (
    <Stack direction="row" gap={{ xs: 1, md: 2 }} sx={{ mb: 3, overflowX: "auto", pb: 0.5 }}>
      {steps.map((s, i) => {
        const done = i < index; const on = i === index;
        return (
          <Box key={s.id} component="button" type="button" disabled={!done} onClick={() => onGo(i)} sx={{ display: "flex", alignItems: "center", gap: 1, flex: 1, minWidth: 130, p: 0, border: 0, background: "none", cursor: done ? "pointer" : "default", fontFamily: "inherit", textAlign: "left" }}>
            <Box sx={{ width: 30, height: 30, flex: "none", display: "grid", placeItems: "center", borderRadius: "50%", fontSize: 13, fontWeight: 800, color: done || on ? "#fff" : fg.tertiary, backgroundColor: done ? palette.success : on ? palette.primary : "transparent", border: `2px solid ${done ? palette.success : on ? palette.primary : border.primary}` }}>{done ? <Checkmark16Filled /> : i + 1}</Box>
            <Typography sx={{ fontSize: 14, fontWeight: on ? 800 : 600, color: on ? fg.primary : fg.secondary, whiteSpace: "nowrap" }}>{s.label}</Typography>
            {i < steps.length - 1 && <Box sx={{ flex: 1, height: 2, minWidth: 12, backgroundColor: done ? palette.success : border.primary, borderRadius: 1 }} />}
          </Box>
        );
      })}
    </Stack>
  );
}
