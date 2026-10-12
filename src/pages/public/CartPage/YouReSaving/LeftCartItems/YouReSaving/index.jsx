// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { CheckmarkCircle24Filled } from "@fluentui/react-icons";
import { money } from "../../../lib";

export default function YouReSaving({ fg, main, savingsTotal }) {
  return (
    savingsTotal > 0 && (
      <Stack
        direction="row"
        alignItems="center"
        gap={1}
        sx={{
          backgroundColor: `${main.primary}0f`,
          border: `1px solid ${main.primary}33`,
          borderRadius: radiusTokens.md,
          px: 2,
          py: 1.2,
          mb: 2.5,
        }}
      >
        <CheckmarkCircle24Filled style={{ fontSize: 18, color: main.primary }} />
        <Typography sx={{ fontSize: 13, color: fg.primary }}>
          You're saving <b>{money(savingsTotal)}</b> on this order.
        </Typography>
      </Stack>
    )
  );
}
