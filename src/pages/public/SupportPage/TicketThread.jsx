import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Send24Filled } from "@fluentui/react-icons";
import { Bone } from "@/components/skeletons";
import { useTicketThread } from "@/Hooks/supportTickets";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";

/** A ticket's conversation with a reply box. */
export default function TicketThread({ ticket, onBack }) {
  const { bg, fg, border } = useColor();
  const { loading, messages, sending, reply } = useTicketThread(ticket.id);
  const [draft, setDraft] = useState("");
  const closed = ["resolved", "closed"].includes(ticket.status);
  const send = async () => { if (await reply(draft.trim())) setDraft(""); };

  return (
    <Box sx={{ borderRadius: radius[8], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}`, overflow: "hidden" }}>
      <Stack direction="row" alignItems="center" gap={1.5} sx={{ p: 2, borderBottom: `1px solid ${border.secondary}` }}>
        <Box component="button" type="button" onClick={onBack} sx={{ border: 0, background: "none", cursor: "pointer", fontWeight: 800, color: palette.primary, fontFamily: typefaces.body }}>← Back</Box>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, color: fg.primary, flexGrow: 1 }} noWrap>{ticket.subject}</Typography>
      </Stack>
      <Stack gap={1.5} sx={{ p: 2.5, minHeight: 260, maxHeight: 460, overflowY: "auto", backgroundColor: bg.secondary }} className="th-hide-scroll">
        {loading ? [0, 1, 2].map((i) => <Bone key={i} h={56} w={i % 2 ? "55%" : "70%"} r={radius[6]} sx={{ alignSelf: i % 2 ? "flex-end" : "flex-start" }} />) : messages.length === 0 ? (
          <Typography sx={{ color: fg.secondary }}>No messages yet.</Typography>
        ) : messages.map((m) => (
          <Box key={m.id} className="th-slide-up" sx={{ alignSelf: m.fromStaff ? "flex-start" : "flex-end", maxWidth: "82%", px: 2, py: 1.25, borderRadius: radius[6], color: m.fromStaff ? fg.primary : "#fff", backgroundColor: m.fromStaff ? bg.tertiary : palette.primary, border: m.fromStaff ? `1px solid ${border.secondary}` : "none" }}>
            {m.fromStaff && <Typography sx={{ fontSize: 12, fontWeight: 800, color: palette.primary }}>{m.author || "TetyHub Support"}</Typography>}
            <Typography sx={{ whiteSpace: "pre-line", lineHeight: 1.55 }}>{m.text}</Typography>
            {m.attachment && <Box component="a" href={m.attachment} target="_blank" rel="noreferrer" sx={{ display: "inline-block", mt: 0.5, fontSize: 13, fontWeight: 800, color: "inherit", textDecoration: "underline" }}>View attachment</Box>}
            {m.at && <Typography sx={{ mt: 0.5, fontSize: 11.5, opacity: 0.7 }}>{new Date(m.at).toLocaleString("en-GB")}</Typography>}
          </Box>
        ))}
      </Stack>
      {closed ? <Typography sx={{ p: 2, textAlign: "center", color: fg.secondary }}>This ticket is {ticket.status}. Open a new one if you still need help.</Typography> : (
        <Stack direction="row" gap={1} sx={{ p: 1.5, borderTop: `1px solid ${border.secondary}` }}>
          <Box component="input" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && draft.trim() && send()} placeholder="Write a reply…" sx={{ flexGrow: 1, px: 2, py: 1.2, fontSize: 15, fontFamily: typefaces.body, color: fg.primary, borderRadius: radius.full, backgroundColor: bg.secondary, border: `1px solid ${border.primary}`, outlineColor: palette.accent }} />
          <Box component="button" type="button" aria-label="Send reply" disabled={!draft.trim() || sending} onClick={send} sx={{ width: 46, height: 46, border: 0, borderRadius: "50%", cursor: "pointer", color: "#fff", backgroundColor: palette.primary, display: "grid", placeItems: "center", "&:disabled": { opacity: 0.5 } }}><Send24Filled style={{ fontSize: 20 }} /></Box>
        </Stack>
      )}
    </Box>
  );
}
