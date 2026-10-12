import { useColor } from "@/contexts/color";
import { Box, Typography, Stack } from "@mui/material";
import { radius, palette, typefaces } from "@/lib/theme";

/* ───────────────────────────── FieldInput ───────────────────────────── */

/** Themed text input / textarea with label, helper and error text. */
export function FieldInput({ label, value, onChange, placeholder, type = "text", multiline = false, rows = 4, helper, error, prefix, inputProps, sx }) {
  const { fg, border, bg } = useColor();
  const common = {
    value,
    onChange: (e) => onChange?.(e.target.value),
    placeholder,
    ...inputProps,
    style: { fontFamily: "inherit" },
  };
  return (
    <Box sx={sx}>
      {label && <Typography sx={{ mb: 0.75, fontSize: 13, fontWeight: 600, color: fg.primary }}>{label}</Typography>}
      <Stack direction="row" alignItems={multiline ? "flex-start" : "center"} sx={{ borderRadius: radius[4], border: `1px solid ${error ? palette.danger : border.primary}`, backgroundColor: bg.secondary, px: 1.5, transition: "border-color .2s ease", "&:focus-within": { borderColor: error ? palette.danger : palette.primary, backgroundColor: bg.tertiary } }}>
        {prefix && <Typography sx={{ mr: 0.75, mt: multiline ? 1.25 : 0, color: fg.tertiary, fontWeight: 600 }}>{prefix}</Typography>}
        <Box
          component={multiline ? "textarea" : "input"}
          type={multiline ? undefined : type}
          rows={multiline ? rows : undefined}
          {...common}
          sx={{ flexGrow: 1, width: "100%", border: 0, outline: 0, background: "transparent", resize: multiline ? "vertical" : "none", py: 1.25, fontSize: 14.5, fontFamily: typefaces.body, color: fg.primary, "&::placeholder": { color: fg.tertiary } }}
        />
      </Stack>
      {(error || helper) && <Typography sx={{ mt: 0.5, fontSize: 12.5, color: error ? palette.danger : fg.tertiary }}>{error || helper}</Typography>}
    </Box>
  );
}

export default FieldInput;
