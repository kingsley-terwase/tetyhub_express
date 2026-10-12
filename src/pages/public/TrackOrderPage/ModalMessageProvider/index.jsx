// @ts-nocheck
import Overlay from "../Overlay";
import { Stack, Box, Typography, InputBase } from "@mui/material";
import { typefaces, radiusTokens } from "@/lib/theme";
import { PROVIDER } from "../data";
import { Dismiss24Regular, Send24Filled } from "@fluentui/react-icons";

export default function ModalMessageProvider({ bg, border, draft, fg, main, sendMessage, setDraft, setShowMessage, showMessage, thread }) {
  return (
    showMessage && (
      <Overlay onClose={() => setShowMessage(false)} wide>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 2 }}
        >
          <Stack direction="row" alignItems="center" gap={1}>
            <Box
              sx={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                backgroundColor: main.primary,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: typefaces.primary,
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              {PROVIDER.name.charAt(0)}
            </Box>
            <Stack>
              <Typography
                sx={{ fontSize: 14, fontWeight: 700, color: fg.primary }}
              >
                {PROVIDER.name}
              </Typography>
              <Typography sx={{ fontSize: 11, color: fg.tertiary }}>
                Usually replies within an hour
              </Typography>
            </Stack>
          </Stack>
          <Dismiss24Regular
            onClick={() => setShowMessage(false)}
            style={{ fontSize: 18, color: fg.tertiary, cursor: "pointer" }}
          />
        </Stack>
    
        <Stack
          gap={1.2}
          sx={{ maxHeight: 260, overflowY: "auto", mb: 1.8, pr: 0.5 }}
        >
          {thread.map((m, i) => (
            <Box
              key={i}
              sx={{
                alignSelf: m.from === "me" ? "flex-end" : "flex-start",
                maxWidth: "78%",
                backgroundColor:
                  m.from === "me" ? main.primary : bg.secondary,
                color: m.from === "me" ? "#fff" : fg.primary,
                borderRadius: radiusTokens.sm ?? 10,
                px: 1.4,
                py: 1,
                ml: m.from === "me" ? "auto" : 0,
              }}
            >
              <Typography sx={{ fontSize: 13, lineHeight: 1.4 }}>
                {m.text}
              </Typography>
              <Typography sx={{ fontSize: 10, opacity: 0.7, mt: 0.4 }}>
                {m.time}
              </Typography>
            </Box>
          ))}
        </Stack>
    
        <Stack direction="row" gap={1} alignItems="center">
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
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a message..."
              sx={{ fontSize: 13, width: "100%", color: fg.primary }}
            />
          </Box>
          <Box
            onClick={sendMessage}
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
            <Send24Filled style={{ fontSize: 16 }} />
          </Box>
        </Stack>
      </Overlay>
    )
  );
}
