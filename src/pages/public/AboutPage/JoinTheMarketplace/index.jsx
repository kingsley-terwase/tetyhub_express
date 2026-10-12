// @ts-nocheck
import { Box, Stack, Typography, Button } from "@mui/material";
import { spacingTokens, typefaces, radiusTokens } from "@/lib/theme";
import { Rocket24Filled } from "@fluentui/react-icons";

export default function JoinTheMarketplace({ main, navigate }) {
  return (
    <Box
      sx={{
        my: 6,
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        pb: 10,
      }}
    >
      <Stack
        data-aos="zoom-in"
        alignItems="center"
        gap={2}
        sx={{
          textAlign: "center",
          borderRadius: 4,
          py: { xs: 6, md: 4 },
          px: 3,
          background: `linear-gradient(135deg, ${main.primary} 0%, #1e1b4b 130%)`,
        }}
      >
        <Typography
          sx={{
            fontFamily: typefaces.display,
            fontSize: { xs: 24, md: 32 },
            fontWeight: 700,
            color: "#fff",
          }}
        >
          Join the marketplace built around you
        </Typography>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 15,
            color: "rgba(255,255,255,0.85)",
            maxWidth: 440,
          }}
        >
          Whether you're here to buy, sell, or offer a service — there's a
          place for you.
        </Typography>
        <Button
          onClick={() => navigate("/register")}
          startIcon={<Rocket24Filled style={{ fontSize: 19 }} />}
          sx={{
            mt: 1,
            backgroundColor: "#fff",
            color: main.primary,
            textTransform: "none",
            fontFamily: typefaces.primary,
            fontWeight: 700,
            borderRadius: radiusTokens.md,
            px: 3.5,
            py: 1.3,
            "&:hover": { backgroundColor: "#fff", opacity: 0.9 },
          }}
        >
          Get Started
        </Button>
      </Stack>
    </Box>
  );
}
