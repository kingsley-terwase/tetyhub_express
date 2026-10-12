import { useColor } from "@/contexts/color";
import { Box, Stack, Typography } from "@mui/material";
import { radius, shadowColors, typefaces } from "@/lib/theme";

/* ─────────────────────────────── Panel ─────────────────────────────── */

function Panel({ title, subtitle, action, children, padded = true, sx, bodySx }) {
  const { bg, fg, border, theme } = useColor();
  return (
    <Box sx={{ backgroundColor: bg.tertiary, border: `1px solid ${border.primary}`, borderRadius: radius[8], boxShadow: shadowColors[theme].soft, minWidth: 0, ...sx }}>
      {(title || action) && (
        <Stack direction="row" alignItems="center" justifyContent="space-between" gap={2} sx={{ px: 2.5, pt: 2.25, pb: padded ? 0 : 2, borderBottom: padded ? "none" : `1px solid ${border.secondary}` }}>
          <Box>
            <Typography sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: 16, color: fg.primary }}>{title}</Typography>
            {subtitle && <Typography sx={{ mt: 0.25, fontSize: 13, color: fg.tertiary }}>{subtitle}</Typography>}
          </Box>
          {action}
        </Stack>
      )}
      <Box sx={{ p: padded ? 2.5 : 0, ...bodySx }}>{children}</Box>
    </Box>
  );
}

export default Panel;
