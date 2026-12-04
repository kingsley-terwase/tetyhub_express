// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { spacingTokens, typefaces, radiusTokens } from "@/lib/theme";
import { ShoppingBagRegular, ArrowRight24Regular } from "@fluentui/react-icons";

export default function YourCartIs({ bg, fg, main, navigate }) {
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
        <Box
          sx={{
            width: 84,
            height: 84,
            borderRadius: "50%",
            backgroundColor: `${main.primary}14`,
            color: main.primary,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 1,
          }}
        >
          <ShoppingBagRegular style={{ fontSize: 36 }} />
        </Box>
        <Typography
          sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: 22, color: fg.primary }}
        >
          Your cart is empty
        </Typography>
        <Typography sx={{ fontSize: 14, color: fg.secondary, lineHeight: 1.6 }}>
          Nothing here yet. Browse verified providers and add a service or
          product to get started.
        </Typography>
        <Box
          onClick={() => navigate("/categories")}
          sx={{
            mt: 1,
            display: "inline-flex",
            alignItems: "center",
            gap: 0.8,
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
          Browse products
          <ArrowRight24Regular style={{ fontSize: 18 }} />
        </Box>
      </Stack>
    </Box>
  );
}
