import { useColor } from "@/contexts/color";
import { Stack, Box, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";

/* ───────────────────────────── PageHeader ───────────────────────────── */

function PageHeader({ title, subtitle, actions, eyebrow }) {
  const { fg } = useColor();
  return (
    <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems={{ md: "flex-end" }} gap={2} sx={{ mb: 3 }}>
      <Box>
        {eyebrow && (
          <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: fg.tertiary, mb: 0.5 }}>
            {eyebrow}
          </Typography>
        )}
        <Typography component="h1" sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: { xs: 24, md: 28 }, letterSpacing: "-0.025em", lineHeight: 1.2, color: fg.primary }}>
          {title}
        </Typography>
        {subtitle && <Typography component="div" sx={{ mt: 0.75, fontSize: 14.5, color: fg.secondary, maxWidth: 640, lineHeight: 1.55 }}>{subtitle}</Typography>}
      </Box>
      {actions && <Stack direction="row" gap={1.25} flexWrap="wrap">{actions}</Stack>}
    </Stack>
  );
}

export default PageHeader;
