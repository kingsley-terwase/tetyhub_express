// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { alpha } from "@/config/brand";
import { palette, radiusTokens, spacingTokens } from "@/lib/theme";
import { Warning24Regular } from "@fluentui/react-icons";

export default function ThisCanT() {
  return (
    <Box
      sx={{
        border: `1px solid ${alpha(palette.danger, 0.3)}`,
        backgroundColor: alpha(palette.danger, 0.1),
        borderRadius: radiusTokens.md,
        p: spacingTokens.md,
        mb: 2,
      }}
    >
      <Stack direction="row" gap={1.2}>
        <Warning24Regular
          style={{ fontSize: 20, color: palette.danger, flexShrink: 0 }}
        />
        <Stack gap={0.6}>
          <Typography
            sx={{ fontSize: 13.5, fontWeight: 700, color: palette.danger }}
          >
            This can't be undone
          </Typography>
          <Typography
            sx={{ fontSize: 12.5, color: palette.danger, lineHeight: 1.6 }}
          >
            Closing your account permanently removes your profile, order
            history, saved addresses, and wishlist. Any active bookings must
            be completed or cancelled first. You'll lose access immediately.
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
}
