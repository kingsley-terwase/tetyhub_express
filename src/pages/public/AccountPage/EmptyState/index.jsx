// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

function EmptyState({ icon: Icon, title, body, ctaLabel, onCta, fg, main }) {
  return (
    <Stack alignItems="center" textAlign="center" gap={1} sx={{ py: 6 }}>
      <Box
        sx={{
          width: 60,
          height: 60,
          borderRadius: "50%",
          backgroundColor: `${main.primary}14`,
          color: main.primary,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 0.5,
        }}
      >
        <Icon style={{ fontSize: 26 }} />
      </Box>
      <Typography sx={{ fontSize: 14.5, fontWeight: 700, color: fg.primary }}>
        {title}
      </Typography>
      <Typography sx={{ fontSize: 13, color: fg.secondary, maxWidth: 340 }}>
        {body}
      </Typography>
      {ctaLabel && (
        <Box
          onClick={onCta}
          sx={{
            mt: 1,
            backgroundColor: main.primary,
            color: "#fff",
            borderRadius: radiusTokens.sm ?? 8,
            px: 2.2,
            py: 1,
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {ctaLabel}
        </Box>
      )}
    </Stack>
  );
}

export default EmptyState;
