// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { spacingTokens, typefaces } from "@/lib/theme";

export default function Cart({ fg, itemCount }) {
  return (
    <Box
      sx={{
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        pt: { xs: 3, md: 4.5 },
        pb: 1,
        maxWidth: 1240,
        mx: "auto",
      }}
    >
      <Stack direction="row" alignItems="baseline" gap={1.2} flexWrap="wrap">
        <Typography
          sx={{
            fontFamily: typefaces.display,
            fontWeight: 700,
            fontSize: { xs: 24, md: 30 },
            color: fg.primary,
          }}
        >
          cart
        </Typography>
        <Typography sx={{ fontSize: 14, color: fg.secondary }}>
          {itemCount} item{itemCount === 1 ? "" : "s"}
        </Typography>
      </Stack>
    </Box>
  );
}
