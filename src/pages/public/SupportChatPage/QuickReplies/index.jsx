// @ts-nocheck
import { Box, Stack } from "@mui/material";
import { spacingTokens, radiusTokens } from "@/lib/theme";
import { QUICK_REPLIES } from "../data";

export default function QuickReplies({ border, main, sendMessage, thread }) {
  return (
    thread.length <= 2 && (
      <Box
        sx={{
          px: { xs: spacingTokens.md, md: spacingTokens.xl },
          maxWidth: 760,
          mx: "auto",
          width: "100%",
          pb: 1,
        }}
      >
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {QUICK_REPLIES.map((q) => (
            <Box
              key={q}
              onClick={() => sendMessage(q)}
              sx={{
                border: `1px solid ${border.primary}`,
                borderRadius: radiusTokens.full ?? 999,
                px: 1.6,
                py: 0.7,
                fontSize: 12.5,
                fontWeight: 600,
                color: main.primary,
                cursor: "pointer",
                "&:hover": { backgroundColor: `${main.primary}0a` },
              }}
            >
              {q}
            </Box>
          ))}
        </Stack>
      </Box>
    )
  );
}
