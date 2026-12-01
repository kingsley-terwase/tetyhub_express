import { Box, Stack, Typography } from "@mui/material";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";

/** Variant picker (size / colour / model — whatever the variant is named). */
export default function Variants({ variants, value, onChange }) {
  const { fg, border } = useColor();
  if (!variants.length) return null;
  return (
    <Box>
      <Typography sx={{ mb: 1, fontFamily: typefaces.display, fontWeight: 900, fontSize: 13, letterSpacing: ".06em", color: fg.tertiary }}>OPTIONS</Typography>
      <Stack direction="row" gap={1} flexWrap="wrap">
        {variants.map((v) => {
          const on = v.id === value;
          return <Box key={v.id} component="button" type="button" onClick={() => onChange(v.id)} sx={{ px: 2, py: 0.9, cursor: "pointer", borderRadius: radius.full, fontWeight: 800, fontFamily: typefaces.body, color: on ? "#fff" : fg.primary, backgroundColor: on ? palette.primary : "transparent", border: `1.5px solid ${on ? palette.primary : border.primary}`, transition: "all .2s" }}>{v.name || v.sku}</Box>;
        })}
      </Stack>
    </Box>
  );
}
