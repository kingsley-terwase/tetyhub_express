// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { spacingTokens, typefaces, radiusTokens } from "@/lib/theme";

export default function WeCouldnT({ bg, fg, loadCart, loadError, main, setHasLoaded }) {
  return (
    <Box
      sx={{
        backgroundColor: bg.primary,
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: spacingTokens.md,
      }}
    >
      <Stack alignItems="center" textAlign="center" gap={1.5} sx={{ maxWidth: 380 }}>
        <Typography
          sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: 20, color: fg.primary }}
        >
          We couldn't load your cart
        </Typography>
        <Typography sx={{ fontSize: 14, color: fg.secondary, lineHeight: 1.6 }}>
          {loadError}
        </Typography>
        <Box
          onClick={async () => {
            setHasLoaded(false);
            await loadCart();
          }}
          sx={{
            mt: 1,
            backgroundColor: main.primary,
            color: "#fff",
            borderRadius: radiusTokens.md,
            px: 3,
            py: 1.2,
            cursor: "pointer",
            fontFamily: typefaces.primary,
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          Try again
        </Box>
      </Stack>
    </Box>
  );
}
