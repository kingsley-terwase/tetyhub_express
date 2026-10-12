// @ts-nocheck
import { Box } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

import Conversation from "./Conversation";
import ThreadList from "./ThreadList";

export default function SelectAConversation({ active, activeId, border, draft, fg, main, send, setActiveId, setDraft, threads }) {
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "280px 1fr" },
        height: { xs: "auto", md: 460 },
        overflow: "hidden",
      }}
    >
      {/* Thread list */}
      <ThreadList activeId={activeId} border={border} fg={fg} main={main} setActiveId={setActiveId} threads={threads} />
    
      {/* Conversation */}
      <Conversation active={active} activeId={activeId} border={border} draft={draft} fg={fg} main={main} send={send} setActiveId={setActiveId} setDraft={setDraft} />
    </Box>
  );
}
