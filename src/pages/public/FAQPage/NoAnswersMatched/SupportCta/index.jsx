// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { Chat24Regular, ArrowRight24Regular } from "@fluentui/react-icons";

export default function SupportCta({ bg, border, fg, main, navigate }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      onClick={() => navigate("/support/chat")}
      sx={{
        border: `1px solid ${border.primary}`,
        backgroundColor: bg.secondary,
        borderRadius: radiusTokens.md,
        px: 2.2,
        py: 1.8,
        cursor: "pointer",
        "&:hover": { borderColor: main.primary },
      }}
    >
      <Stack direction="row" alignItems="center" gap={1.4}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            backgroundColor: `${main.primary}14`,
            color: main.primary,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Chat24Regular style={{ fontSize: 19 }} />
        </Box>
        <Stack>
          <Typography
            sx={{ fontSize: 14, fontWeight: 700, color: fg.primary }}
          >
            Still need help?
          </Typography>
          <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
            Chat with TetyHub support — usually replies in minutes.
          </Typography>
        </Stack>
      </Stack>
      <ArrowRight24Regular
        style={{ fontSize: 17, color: main.primary, flexShrink: 0 }}
      />
    </Stack>
  );
}
