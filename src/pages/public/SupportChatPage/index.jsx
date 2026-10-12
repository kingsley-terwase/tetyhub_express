// @ts-nocheck

import { Box } from "@mui/material";

import { useSupportChatPage } from "./useSupportChatPage";
import Input from "./Input";
import QuickReplies from "./QuickReplies";
import ChatThread from "./ChatThread";
import PinnedOrderContext from "./PinnedOrderContext";
import Header from "./Header";

export default function SupportChatPage() {
  const { bg, border, draft, fg, main, orderId, scrollRef, sendMessage, setDraft, setShowContext, showContext, thread, typing } = useSupportChatPage();

  return (
    <Box
      sx={{
        backgroundColor: bg.primary,
        display: "flex",
        flexDirection: "column",
        minHeight: "80vh",
      }}
    >
      {/* header */}
      <Header fg={fg} main={main} />

      {/* pinned order context */}
      <PinnedOrderContext bg={bg} border={border} fg={fg} orderId={orderId} setShowContext={setShowContext} showContext={showContext} />

      {/* chat thread */}
      <ChatThread bg={bg} fg={fg} main={main} scrollRef={scrollRef} thread={thread} typing={typing} />

      {/* quick replies */}
      <QuickReplies border={border} main={main} sendMessage={sendMessage} thread={thread} />

      {/* input */}
      <Input border={border} draft={draft} fg={fg} main={main} sendMessage={sendMessage} setDraft={setDraft} />
    </Box>
  );
}
