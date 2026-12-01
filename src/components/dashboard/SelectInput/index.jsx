import { useColor } from "@/contexts/color";
import { Box, Typography, Stack } from "@mui/material";
import { radius, palette, typefaces } from "@/lib/theme";

/* ───────────────────────────── SelectInput ───────────────────────────── */

/** Themed native select that matches FieldInput (label, helper, error). options: [{ value, label }] */
export function SelectInput({ label, value, onChange, options = [], placeholder, helper, error, disabled, sx }) {
  const { fg, border, bg } = useColor();
  return (
    <Box sx={sx}>
      {label && <Typography sx={{ mb: 0.75, fontSize: 13, fontWeight: 600, color: fg.primary }}>{label}</Typography>}
      <Stack direction="row" alignItems="center" sx={{ borderRadius: radius[4], border: `1px solid ${error ? palette.danger : border.primary}`, backgroundColor: bg.secondary, px: 1, opacity: disabled ? 0.6 : 1, "&:focus-within": { borderColor: error ? palette.danger : palette.primary, backgroundColor: bg.tertiary } }}>
        <Box component="select" value={value ?? ""} disabled={disabled} onChange={(e) => onChange?.(e.target.value)} sx={{ width: "100%", border: 0, outline: 0, background: "transparent", py: 1.25, px: 0.5, fontSize: 14.5, fontFamily: typefaces.body, color: value ? fg.primary : fg.tertiary, cursor: "pointer" }}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </Box>
      </Stack>
      {(error || helper) && <Typography sx={{ mt: 0.5, fontSize: 12.5, color: error ? palette.danger : fg.tertiary }}>{error || helper}</Typography>}
    </Box>
  );
}

export default SelectInput;
