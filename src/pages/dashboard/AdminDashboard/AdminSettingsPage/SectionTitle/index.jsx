// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";

function SectionTitle({ title, subtitle, fg, noMargin }) {
  return (
    <Stack gap={0.3} sx={{ mb: noMargin ? 0 : 0 }}>
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontWeight: 800,
          fontSize: 15,
          color: fg.primary,
        }}
      >
        {title}
      </Typography>
      <Typography sx={{ fontSize: 12, color: fg.tertiary }}>
        {subtitle}
      </Typography>
    </Stack>
  );
}

export default SectionTitle;
