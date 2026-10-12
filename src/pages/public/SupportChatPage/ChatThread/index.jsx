// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { spacingTokens, radiusTokens } from "@/lib/theme";
import { fadeUp, bounce } from "../data";

export default function ChatThread({ bg, fg, main, scrollRef, thread, typing }) {
  return (
    <Box
      ref={scrollRef}
      sx={{
        flexGrow: 1,
        overflowY: "auto",
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        maxWidth: 760,
        mx: "auto",
        width: "100%",
        py: 2,
      }}
    >
      <Stack gap={1.4}>
        {thread.map((m, i) => (
          <Box
            key={i}
            sx={{
              alignSelf: m.from === "me" ? "flex-end" : "flex-start",
              maxWidth: "78%",
              backgroundColor: m.from === "me" ? main.primary : bg.secondary,
              color: m.from === "me" ? "#fff" : fg.primary,
              borderRadius: radiusTokens.md,
              px: 1.8,
              py: 1.2,
              animation: `${fadeUp} 0.25s ease-out both`,
            }}
          >
            <Typography sx={{ fontSize: 13.5, lineHeight: 1.5 }}>
              {m.text}
            </Typography>
            <Typography sx={{ fontSize: 10, opacity: 0.65, mt: 0.5 }}>
              {m.time}
            </Typography>
          </Box>
        ))}
    
        {typing && (
          <Box
            sx={{
              alignSelf: "flex-start",
              backgroundColor: bg.secondary,
              borderRadius: radiusTokens.md,
              px: 1.8,
              py: 1.3,
            }}
          >
            <Stack direction="row" gap={0.5}>
              {[0, 1, 2].map((i) => (
                <Box
                  key={i}
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    backgroundColor: fg.tertiary,
                    animation: `${bounce} 1.1s ${i * 0.15}s infinite ease-in-out`,
                  }}
                />
              ))}
            </Stack>
          </Box>
        )}
      </Stack>
    </Box>
  );
}
