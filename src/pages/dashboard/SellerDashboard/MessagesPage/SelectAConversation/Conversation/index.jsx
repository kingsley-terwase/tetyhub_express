// @ts-nocheck
import { Stack, Box, Typography, InputBase } from "@mui/material";
import { ArrowLeft24Regular, Send24Regular } from "@fluentui/react-icons";
import { Avatar } from "../../../SellerUi";
import { radiusTokens } from "@/lib/theme";

export default function Conversation({ active, activeId, border, draft, fg, main, send, setActiveId, setDraft }) {
  return (
    <Stack
      sx={{
        display: { xs: activeId ? "flex" : "none", md: "flex" },
        minWidth: 0,
        minHeight: 0,
      }}
    >
      {active ? (
        <>
          <Stack
            direction="row"
            alignItems="center"
            gap={1.1}
            sx={{ p: 1.6, borderBottom: `1px solid ${border.primary}` }}
          >
            <Box
              onClick={() => setActiveId(null)}
              sx={{
                display: { xs: "flex", md: "none" },
                color: fg.secondary,
                cursor: "pointer",
              }}
            >
              <ArrowLeft24Regular style={{ fontSize: 18 }} />
            </Box>
            <Avatar name={active.name} size={32} />
            <Typography
              sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}
            >
              {active.name}
            </Typography>
          </Stack>
    
          <Stack gap={1.2} sx={{ p: 2, flexGrow: 1, overflowY: "auto" }}>
            {active.messages.map((m, i) => (
              <Stack
                key={i}
                alignItems={m.from === "me" ? "flex-end" : "flex-start"}
              >
                <Box
                  sx={{
                    maxWidth: "78%",
                    backgroundColor:
                      m.from === "me" ? main.primary : `${fg.secondary}14`,
                    color: m.from === "me" ? "#fff" : fg.primary,
                    borderRadius: radiusTokens.md,
                    px: 1.6,
                    py: 1,
                  }}
                >
                  <Typography sx={{ fontSize: 13, lineHeight: 1.5 }}>
                    {m.text}
                  </Typography>
                </Box>
                <Typography
                  sx={{ fontSize: 10.5, color: fg.tertiary, mt: 0.4 }}
                >
                  {m.time}
                </Typography>
              </Stack>
            ))}
          </Stack>
    
          <Stack
            direction="row"
            gap={1}
            alignItems="center"
            sx={{ p: 1.6, borderTop: `1px solid ${border.primary}` }}
          >
            <Box
              sx={{
                flexGrow: 1,
                border: `1px solid ${border.primary}`,
                borderRadius: radiusTokens.sm ?? 8,
                px: 1.4,
                py: 0.9,
              }}
            >
              <InputBase
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Write a message..."
                sx={{ fontSize: 13.5, width: "100%", color: fg.primary }}
              />
            </Box>
            <Box
              onClick={send}
              sx={{
                width: 40,
                height: 40,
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
              <Send24Regular style={{ fontSize: 16 }} />
            </Box>
          </Stack>
        </>
      ) : (
        <Stack
          alignItems="center"
          justifyContent="center"
          sx={{ height: "100%", p: 3 }}
        >
          <Typography sx={{ fontSize: 13, color: fg.tertiary }}>
            Select a conversation
          </Typography>
        </Stack>
      )}
    </Stack>
  );
}
