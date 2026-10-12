// @ts-nocheck
import { Box, Typography, Stack, InputBase } from "@mui/material";
import { radiusTokens, spacingTokens } from "@/lib/theme";
import { fadeUp } from "../../data";
import { Mail24Regular } from "@fluentui/react-icons";

export default function ContactPreference({ border, email, fg, setEmail }) {
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        p: spacingTokens.md,
        mb: spacingTokens.md,
        animation: `${fadeUp} 0.3s ease-out 0.1s both`,
      }}
    >
      <Typography
        sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary, mb: 1.2 }}
      >
        Where should we send updates?
      </Typography>
      <Stack
        direction="row"
        alignItems="center"
        gap={0.9}
        sx={{
          border: `1px solid ${border.primary}`,
          borderRadius: radiusTokens.sm ?? 8,
          px: 1.6,
          py: 1.1,
        }}
      >
        <Mail24Regular style={{ fontSize: 16, color: fg.tertiary }} />
        <InputBase
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          sx={{ fontSize: 13, flexGrow: 1, color: fg.primary }}
        />
      </Stack>
    </Box>
  );
}
