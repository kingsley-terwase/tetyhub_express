// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { spacingTokens, radiusTokens, typefaces } from "@/lib/theme";

export default function GetInTouch({ fg, main }) {
  return (
    <Box
      sx={{
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        pt: { xs: 8, md: 10 },
        pb: 4,
        textAlign: "center",
      }}
    >
      <Stack
        data-aos="fade-up"
        alignItems="center"
        gap={1.5}
        sx={{ maxWidth: 560, mx: "auto" }}
      >
        <Box
          sx={{
            px: 1.5,
            py: 0.5,
            borderRadius: radiusTokens.full ?? 999,
            border: `1px solid ${main.primary}55`,
            backgroundColor: `${main.primary}0d`,
          }}
        >
          <Typography
            sx={{
              fontFamily: typefaces.display,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: main.primary,
            }}
          >
            GET IN TOUCH
          </Typography>
        </Box>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: { xs: 28, md: 40 },
            fontWeight: 800,
            color: fg.primary,
            lineHeight: 1.15,
          }}
        >
          We're here to help
        </Typography>
        <Typography
          sx={{ fontFamily: typefaces.primary, fontSize: 15, color: fg.secondary }}
        >
          Questions, feedback, or just want to say hi — send us a message and
          a real person will get back to you.
        </Typography>
      </Stack>
    </Box>
  );
}
