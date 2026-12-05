import { Box, InputBase, Stack, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

/** Labelled text input with inline validation message. */
export default function Field({ label, hint, value, onChange, error, colors, required, ...rest }) {
  const { fg, border } = colors;
  return (
    <Stack gap={0.6} sx={{ mb: 1.8 }}>
      <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>{label}{required && <span style={{ color: "#d92d20" }}> *</span>}</Typography>
      <Box sx={{ border: `1px solid ${error ? "#d92d20" : border.primary}`, borderRadius: radiusTokens.sm ?? 8, px: 1.4, py: 1 }}>
        <InputBase fullWidth value={value} onChange={(e) => onChange(e.target.value)} inputProps={{ "aria-label": label }} sx={{ fontSize: 15, color: fg.primary }} {...rest} />
      </Box>
      {error ? <Typography sx={{ fontSize: 12, color: "#d92d20", fontWeight: 600 }}>{error}</Typography>
        : hint && <Typography sx={{ fontSize: 12, color: fg.tertiary }}>{hint}</Typography>}
    </Stack>
  );
}
