import { useColor } from "@/contexts/color";
import { Box, Stack, Switch, Typography } from "@mui/material";
import { palette } from "@/lib/theme";

/* ───────────────────────────── SwitchField ───────────────────────────── */

/** Labelled on/off row used for "default address", "active", "internal note"… */
export function SwitchField({ label, hint, checked, onChange, disabled }) {
  const { fg } = useColor();
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" gap={2}>
      <Box>
        <Typography sx={{ fontSize: 14, fontWeight: 600, color: fg.primary }}>{label}</Typography>
        {hint && <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{hint}</Typography>}
      </Box>
      <Switch checked={Boolean(checked)} disabled={disabled} onChange={(e) => onChange?.(e.target.checked)} sx={{ "& .MuiSwitch-switchBase.Mui-checked": { color: palette.primary }, "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: palette.primary } }} />
    </Stack>
  );
}

export default SwitchField;
