import { Box, Stack, Typography } from "@mui/material";
import { useColor } from "@/contexts/color";
import { palette } from "@/lib/theme";
import { MOTIFS, THEME_LIST } from "@/services/ads/themes";
import Motif from "../AdCreative/Motif";

const Label = ({ children }) => { const { fg } = useColor(); return <Typography sx={{ mb: 0.75, fontSize: 13, fontWeight: 600, color: fg.primary }}>{children}</Typography>; };

export function ThemePicker({ value, onChange }) {
  return (
    <Box>
      <Label>Colour theme</Label>
      <Stack direction="row" gap={1} flexWrap="wrap">
        {THEME_LIST.map((t) => (
          <Box key={t.id} component="button" type="button" title={t.label} aria-label={t.label} aria-pressed={value === t.id} onClick={() => onChange(t.id)}
            sx={{ width: 46, height: 46, p: 0, cursor: "pointer", borderRadius: "14px", border: `3px solid ${value === t.id ? palette.primary : "transparent"}`, outline: value === t.id ? `2px solid #fff` : "none", background: `linear-gradient(135deg, ${t.a}, ${t.b} 55%, ${t.c})`, boxShadow: "0 6px 14px -8px rgba(0,0,0,.5)", transition: "transform .2s", "&:hover": { transform: "scale(1.08)" } }} />
        ))}
      </Stack>
    </Box>
  );
}

export function MotifPicker({ value, theme, onChange, disabled }) {
  const { bg, border } = useColor();
  const t = THEME_LIST.find((x) => x.id === theme) ?? THEME_LIST[0];
  return (
    <Box sx={{ opacity: disabled ? 0.45 : 1 }}>
      <Label>Illustration</Label>
      <Stack direction="row" gap={1} flexWrap="wrap">
        {MOTIFS.map((m) => (
          <Box key={m.id} component="button" type="button" title={m.label} aria-label={m.label} aria-pressed={value === m.id} disabled={disabled} onClick={() => onChange(m.id)}
            sx={{ width: 58, height: 58, p: 0.75, cursor: "pointer", borderRadius: "14px", border: `2px solid ${value === m.id ? palette.primary : border.primary}`, background: bg.secondary, "--ad-pop": t.pop, "--ad-ink": t.ink, "--ad-a": t.a, "--ad-b": t.b, "--ad-c": t.c }}>
            <Box sx={{ borderRadius: "9px", background: `linear-gradient(135deg, ${t.a}, ${t.b})`, p: 0.5 }}><Motif id={m.id} className="" /></Box>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
