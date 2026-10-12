// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { spacingTokens, radiusTokens } from "@/lib/theme";
import { fadeUp } from "../data";
import { Dismiss24Regular } from "@fluentui/react-icons";

export default function PinnedOrderContext({ bg, border, fg, orderId, setShowContext, showContext }) {
  return (
    showContext && (
      <Box
        sx={{
          px: { xs: spacingTokens.md, md: spacingTokens.xl },
          maxWidth: 760,
          mx: "auto",
          width: "100%",
          mb: 1,
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{
            backgroundColor: bg.secondary,
            border: `1px solid ${border.primary}`,
            borderRadius: radiusTokens.sm ?? 8,
            px: 1.6,
            py: 1,
            animation: `${fadeUp} 0.3s ease-out both`,
          }}
        >
          <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
            Viewing this chat in context of order{" "}
            <b style={{ color: fg.primary }}>{orderId}</b>
          </Typography>
          <Dismiss24Regular
            onClick={() => setShowContext(false)}
            style={{ fontSize: 15, color: fg.tertiary, cursor: "pointer" }}
          />
        </Stack>
      </Box>
    )
  );
}
