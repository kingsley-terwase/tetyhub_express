// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import SectionHeader from "../SectionHeader";
import { MESSAGES } from "../data";

function InboxSection({ bg, fg, border, main }) {
  return (
    <Box>
      <SectionHeader
        title="Inbox"
        subtitle="Messages from providers, sellers, and TetyHub support."
        fg={fg}
      />
      <Stack gap={0}>
        {MESSAGES.map((m, i) => (
          <Stack
            key={i}
            direction="row"
            alignItems="center"
            gap={1.4}
            sx={{
              py: 1.6,
              borderBottom:
                i < MESSAGES.length - 1
                  ? `1px solid ${border.primary}`
                  : "none",
              cursor: "pointer",
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                backgroundColor: main.primary,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 15,
                flexShrink: 0,
              }}
            >
              {m.from.charAt(0)}
            </Box>
            <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
              >
                <Typography
                  sx={{
                    fontSize: 13.5,
                    fontWeight: m.unread ? 800 : 600,
                    color: fg.primary,
                  }}
                >
                  {m.from}
                </Typography>
                <Typography
                  sx={{ fontSize: 11, color: fg.tertiary, flexShrink: 0 }}
                >
                  {m.time}
                </Typography>
              </Stack>
              <Typography noWrap sx={{ fontSize: 12.5, color: fg.secondary }}>
                {m.preview}
              </Typography>
            </Stack>
            {m.unread && (
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: main.primary,
                  flexShrink: 0,
                }}
              />
            )}
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}

export default InboxSection;
