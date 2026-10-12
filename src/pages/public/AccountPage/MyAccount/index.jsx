// @ts-nocheck
import { Box, Typography } from "@mui/material";
import { spacingTokens, typefaces } from "@/lib/theme";

export default function MyAccount({ fg }) {
  return (
    <Box
      sx={{
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        pt: { xs: 3, md: 4 },
        pb: 1,
      }}
    >
      <Typography
        sx={{
          fontFamily: typefaces.display,
          fontWeight: 700,
          fontSize: { xs: 22, md: 26 },
          color: fg.primary,
        }}
      >
        My Account
      </Typography>
    </Box>
  );
}
