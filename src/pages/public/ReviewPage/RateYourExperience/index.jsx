// @ts-nocheck
import { Box, Typography } from "@mui/material";
import { spacingTokens, typefaces } from "@/lib/theme";

export default function RateYourExperience({ fg, orderId }) {
  return (
    <Box
      sx={{
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        pt: { xs: 3, md: 4.5 },
        pb: 2,
        maxWidth: 640,
        mx: "auto",
      }}
    >
      <Typography
        sx={{
          fontFamily: typefaces.display,
          fontWeight: 700,
          fontSize: { xs: 22, md: 28 },
          color: fg.primary,
        }}
      >
        Rate your experience
      </Typography>
      <Typography sx={{ fontSize: 13, color: fg.tertiary, mt: 0.4 }}>
        Order {orderId}
      </Typography>
    </Box>
  );
}
