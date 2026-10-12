// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { radiusTokens, spacingTokens, typefaces } from "@/lib/theme";
import { fadeUp } from "../../data";

export default function HowWasThePart1({ border, fg, items, main, provider }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      gap={1.4}
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        p: spacingTokens.md,
        mb: spacingTokens.md,
        animation: `${fadeUp} 0.3s ease-out both`,
      }}
    >
      <Box
        sx={{
          width: 46,
          height: 46,
          borderRadius: "50%",
          backgroundColor: main.primary,
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: typefaces.primary,
          fontWeight: 700,
          fontSize: 17,
          flexShrink: 0,
        }}
      >
        {provider.name.charAt(0)}
      </Box>
      <Stack sx={{ minWidth: 0 }}>
        <Typography
          sx={{ fontSize: 14.5, fontWeight: 700, color: fg.primary }}
        >
          {provider.name}
        </Typography>
        <Typography sx={{ fontSize: 12.5, color: fg.tertiary }} noWrap>
          {items.map((it) => it.title).join(", ")}
        </Typography>
      </Stack>
    </Stack>
  );
}
