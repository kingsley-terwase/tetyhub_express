// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { spacingTokens, typefaces } from "@/lib/theme";
import StatusPill from "../StatusPill";
import { STAGES } from "../data";

export default function Header({ cancelled, fg, main, orderId, stageIndex }) {
  return (
    <Box
      sx={{
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        pt: { xs: 3, md: 4.5 },
        pb: 2,
        maxWidth: 1140,
        mx: "auto",
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        gap={1.5}
      >
        <Stack
          direction="row"
          alignItems="baseline"
          gap={1.2}
          flexWrap="wrap"
        >
          <Typography
            sx={{
              fontFamily: typefaces.display,
              fontWeight: 700,
              fontSize: { xs: 22, md: 28 },
              color: fg.primary,
            }}
          >
            Order {orderId}
          </Typography>
          <StatusPill
            label={cancelled ? "Cancelled" : STAGES[stageIndex].label}
            tone={cancelled ? "error" : "active"}
            main={main}
            fg={fg}
          />
        </Stack>
        <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>
          Placed on {STAGES[0].stamp}
        </Typography>
      </Stack>
    </Box>
  );
}
