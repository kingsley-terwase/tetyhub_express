// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { spacingTokens, typefaces, radiusTokens } from "@/lib/theme";

export default function OurStory({ fg, main }) {
  return (
    <Box
      sx={{
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        py: { xs: 6, md: 8 },
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        gap={5}
        alignItems="center"
      >
        <Stack data-aos="fade-left" gap={2} sx={{ flex: 1 }}>
          <Typography
            sx={{
              fontFamily: typefaces.display,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: main.primary,
            }}
          >
            OUR STORY
          </Typography>
          <Typography
            sx={{
              fontFamily: typefaces.display,
              fontSize: { xs: 24, md: 28 },
              fontWeight: 700,
              color: fg.primary,
            }}
          >
            Started with one simple frustration
          </Typography>
          <Typography
            sx={{
              fontFamily: typefaces.display,
              fontSize: 14.5,
              color: fg.secondary,
              lineHeight: 1.75,
            }}
          >
            Too many small sellers were stuck choosing between platforms built
            for huge retailers, or none at all. TetyHub started as a simple
            idea: give anyone with a product or a skill a real storefront,
            without the fees or complexity that keep people out.
          </Typography>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 14.5,
              color: fg.secondary,
              lineHeight: 1.75,
            }}
          >
            Today, that's grown into a marketplace where buyers can shop
            products and book services side by side — and where sellers keep
            more of what they earn.
          </Typography>
        </Stack>
        <Box
          data-aos="fade-right"
          sx={{ flex: 1, borderRadius: radiusTokens.lg, overflow: "hidden" }}
        >
          <Box
            component="img"
            src="https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=700&q=70"
            alt=""
            sx={{
              width: "100%",
              height: 340,
              objectFit: "cover",
              display: "block",
            }}
          />
        </Box>
      </Stack>
    </Box>
  );
}
