// @ts-nocheck
import { Box, Typography, InputBase, Stack } from "@mui/material";
import { radiusTokens, spacingTokens } from "@/lib/theme";
import { fadeUp } from "../../data";
import { Attach24Regular } from "@fluentui/react-icons";

export default function Description({ border, description, fg, setDescription }) {
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        p: spacingTokens.md,
        mb: spacingTokens.md,
        animation: `${fadeUp} 0.3s ease-out 0.05s both`,
      }}
    >
      <Typography
        sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary, mb: 1.2 }}
      >
        Tell us what happened
      </Typography>
      <Box
        sx={{
          border: `1px solid ${border.primary}`,
          borderRadius: radiusTokens.sm ?? 8,
          px: 1.6,
          py: 1.2,
          mb: 1.2,
        }}
      >
        <InputBase
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Give as much detail as you can — dates, times, and what you expected vs. what happened."
          multiline
          minRows={4}
          sx={{ fontSize: 13, width: "100%", color: fg.primary }}
        />
      </Box>
      <Stack
        direction="row"
        alignItems="center"
        gap={0.8}
        sx={{
          border: `1px dashed ${border.primary}`,
          borderRadius: radiusTokens.sm ?? 8,
          px: 1.6,
          py: 1.1,
          cursor: "pointer",
          width: "fit-content",
        }}
      >
        <Attach24Regular style={{ fontSize: 16, color: fg.secondary }} />
        <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
          Attach photos (optional)
        </Typography>
      </Stack>
    </Box>
  );
}
