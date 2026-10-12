// @ts-nocheck
import { Box, Stack, InputBase, Typography } from "@mui/material";
import { spacingTokens, radiusTokens } from "@/lib/theme";
import { Send24Filled, ShieldCheckmark24Regular } from "@fluentui/react-icons";

export default function Input({ border, draft, fg, main, sendMessage, setDraft }) {
  return (
    <Box
      sx={{
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        pb: { xs: 3, md: 4 },
        maxWidth: 760,
        mx: "auto",
        width: "100%",
      }}
    >
      <Stack direction="row" gap={1} alignItems="center">
        <Box
          sx={{
            flexGrow: 1,
            border: `1px solid ${border.primary}`,
            borderRadius: radiusTokens.md,
            px: 1.8,
            py: 1.1,
          }}
        >
          <InputBase
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type your message..."
            sx={{ fontSize: 13.5, width: "100%", color: fg.primary }}
          />
        </Box>
        <Box
          onClick={() => sendMessage()}
          sx={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            backgroundColor: main.primary,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          <Send24Filled style={{ fontSize: 17 }} />
        </Box>
      </Stack>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        gap={0.7}
        sx={{ mt: 1.6 }}
      >
        <ShieldCheckmark24Regular
          style={{ fontSize: 13, color: fg.tertiary }}
        />
        <Typography sx={{ fontSize: 11, color: fg.tertiary }}>
          Conversations are private and reviewed only by TetyHub support
        </Typography>
      </Stack>
    </Box>
  );
}
