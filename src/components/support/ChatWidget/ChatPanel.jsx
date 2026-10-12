import { useState } from "react";
import { Box, IconButton, InputBase, Stack, Typography } from "@mui/material";
import { Dismiss24Regular, Send24Filled } from "@fluentui/react-icons";
import { Logo } from "@/components/brand";
import { useColor } from "@/contexts/color";
import { alpha } from "@/config/brand";
import { gradients, palette, radius, shadowColors, typefaces } from "@/lib/theme";
import { QUICK_REPLIES } from "./data";
import MessageBubble from "./MessageBubble";
import TypingDots from "./TypingDots";
import { useChat } from "./useChat";

/** The open chat window. */
export default function ChatPanel({ onClose }) {
  const { bg, fg, border, theme } = useColor();
  const { messages, typing, send, endRef } = useChat();
  const [draft, setDraft] = useState("");

  const submit = (e) => {
    e.preventDefault();
    send(draft);
    setDraft("");
  };

  return (
    <Box
      className="th-pop"
      sx={{
        position: "fixed", zIndex: 1300, right: { xs: 12, md: 24 }, bottom: { xs: 88, md: 100 },
        width: { xs: "calc(100vw - 24px)", sm: 380 }, height: { xs: "70vh", sm: 540 }, maxHeight: "calc(100vh - 120px)",
        display: "flex", flexDirection: "column", overflow: "hidden", transformOrigin: "bottom right",
        borderRadius: radius[10], backgroundColor: bg.tertiary, border: `1px solid ${border.primary}`, boxShadow: shadowColors[theme].xl,
      }}
    >
      <Stack direction="row" alignItems="center" gap={1.5} sx={{ p: 2, color: "#fff", background: gradients.brand }}>
        <Box sx={{ p: 0.75, borderRadius: radius[5], backgroundColor: "#fff" }}><Logo iconOnly size={30} /></Box>
        <Box sx={{ flexGrow: 1 }}>
          <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, lineHeight: 1.2 }}>TetyHub Support</Typography>
          <Stack direction="row" alignItems="center" gap={0.75}>
            <Box className="th-blink" sx={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: palette.success }} />
            <Typography sx={{ fontSize: 12.5, color: alpha("#FFFFFF", 0.85) }}>Online · replies in minutes</Typography>
          </Stack>
        </Box>
        <IconButton onClick={onClose} aria-label="Close chat" sx={{ color: "#fff" }}><Dismiss24Regular style={{ fontSize: 20 }} /></IconButton>
      </Stack>

      <Stack gap={1.25} className="th-hide-scroll" sx={{ flexGrow: 1, overflowY: "auto", p: 2 }}>
        {messages.map((m) => <MessageBubble key={m.id} message={m} />)}
        {typing && <TypingDots />}
        <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ pt: 0.5 }}>
          {QUICK_REPLIES.map((q) => (
            <Box key={q} component="button" type="button" onClick={() => send(q)}
              sx={{ cursor: "pointer", px: 1.5, py: 0.6, fontSize: 13, fontWeight: 600, fontFamily: typefaces.body, borderRadius: radius.full,
                color: palette.primary, backgroundColor: "transparent", border: `1.5px solid ${palette.primary}`, transition: "all .2s",
                "&:hover": { color: "#fff", backgroundColor: palette.primary } }}>
              {q}
            </Box>
          ))}
        </Stack>
        <div ref={endRef} />
      </Stack>

      <Stack component="form" onSubmit={submit} direction="row" alignItems="center" gap={1} sx={{ p: 1.5, borderTop: `1px solid ${border.secondary}` }}>
        <InputBase value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type your message…" sx={{ flexGrow: 1, px: 1.75, py: 0.6, fontSize: 14.5, borderRadius: radius.full, color: fg.primary, backgroundColor: bg.secondary }} />
        <IconButton type="submit" aria-label="Send" disabled={!draft.trim()} sx={{ color: "#fff", backgroundColor: palette.primary, "&:hover": { backgroundColor: palette.primaryDark }, "&.Mui-disabled": { color: "#fff", opacity: 0.4, backgroundColor: palette.primary } }}>
          <Send24Filled style={{ fontSize: 18 }} />
        </IconButton>
      </Stack>
    </Box>
  );
}
