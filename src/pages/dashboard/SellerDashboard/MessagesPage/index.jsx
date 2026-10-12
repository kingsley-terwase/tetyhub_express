// @ts-nocheck

import { Box } from "@mui/material";
import { PageHeader } from "../SellerUi";

import { useMessagesPage } from "./useMessagesPage";
import SelectAConversation from "./SelectAConversation";

export default function MessagesPage() {
  const { active, activeId, border, draft, fg, main, preselected, send, setActiveId, setDraft, threads } = useMessagesPage();

  return (
    <Box>
      <PageHeader
        title="Messages"
        subtitle={
          preselected
            ? `Jumped in from ${preselected.name}'s profile`
            : "Conversations with your buyers."
        }
        fg={fg}
      />

      <SelectAConversation active={active} activeId={activeId} border={border} draft={draft} fg={fg} main={main} send={send} setActiveId={setActiveId} setDraft={setDraft} threads={threads} />
    </Box>
  );
}
