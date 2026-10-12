// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { spacingTokens, typefaces } from "@/lib/theme";
import { HeadsetVr24Regular } from "@fluentui/react-icons";

export default function Header({ fg, main }) {
  return (
    <Box
      sx={{
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        pt: { xs: 3, md: 4 },
        pb: 1.5,
        maxWidth: 760,
        mx: "auto",
        width: "100%",
      }}
    >
      <Stack direction="row" alignItems="center" gap={1.2}>
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: "50%",
            backgroundColor: `${main.primary}14`,
            color: main.primary,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <HeadsetVr24Regular style={{ fontSize: 20 }} />
        </Box>
        <Stack>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 15.5,
              fontWeight: 800,
              color: fg.primary,
            }}
          >
            TetyHub Support
          </Typography>
          <Stack direction="row" alignItems="center" gap={0.6}>
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: "#2ecc71",
              }}
            />
            <Typography sx={{ fontSize: 12, color: fg.tertiary }}>
              Online · replies in minutes
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
}
