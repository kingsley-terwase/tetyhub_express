// @ts-nocheck
import { Box, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";

/* ---------------------------- shared bits ---------------------------- */

function SectionHeader({ title, subtitle, fg }) {
  return (
    <Box sx={{ mb: 2.5 }}>
      <Typography
        sx={{
          fontFamily: typefaces.display,
          fontWeight: 700,
          fontSize: { xs: 19, md: 22 },
          color: fg.primary,
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography sx={{ fontSize: 13, color: fg.secondary, mt: 0.4 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

export default SectionHeader;
