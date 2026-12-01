import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import ModalLayout from "@/layouts/ModalLayout";
import { MODAL_WIDTH } from "@/components/feature/FormModal/modalWidth";
import { ActionButton, FieldInput, ImageField, PanelSkeleton, Pill, SelectInput, SwitchField } from "@/components/dashboard";
import { useAdminTicketActions, useAdminTicketThread, useSupportAgents } from "@/Hooks/adminDesk";
import { useAuthStore } from "@/store/auth";
import { useColor } from "@/contexts/color";
import { fullName, formatDateTime } from "@/lib/format";
import { statusLabel, toneFor } from "@/lib/statusTone";
import { alpha } from "@/config/brand";
import { palette } from "@/lib/theme";

function Bubble({ m }) {
  const { fg, bg, border } = useColor();
  const staff = m.role && m.role !== "customer" && m.role !== "vendor";
  return (
    <Stack alignItems={staff ? "flex-end" : "flex-start"}>
      <Box sx={{ maxWidth: "88%", p: 1.5, borderRadius: 2, border: `1px solid ${m.is_internal ? palette.warning : border.primary}`, backgroundColor: m.is_internal ? alpha(palette.warning, 0.1) : staff ? alpha(palette.primary, 0.08) : bg.secondary }}>
        <Typography sx={{ fontSize: 12, fontWeight: 700, color: fg.tertiary, mb: 0.25 }}>{fullName(m)}{m.is_internal ? " · internal note" : staff ? " · staff" : ""} · {formatDateTime(m.created_at)}</Typography>
        <Typography sx={{ fontSize: 14, color: fg.primary, whiteSpace: "pre-wrap" }}>{m.message}</Typography>
        {m.attachment && <Box component="a" href={m.attachment} target="_blank" rel="noreferrer" sx={{ display: "inline-block", mt: 0.75, fontSize: 13, fontWeight: 700, color: palette.primary }}>View attachment</Box>}
      </Box>
    </Stack>
  );
}

/** Read the thread, reply (optionally as an internal note), transfer or accept/decline a transfer. */
export default function TicketThreadModal({ ticket, onClose }) {
  const { fg } = useColor();
  const me = useAuthStore((s) => s.user?.id);
  const { data, loading } = useAdminTicketThread(ticket?.id);
  const { data: agents = [] } = useSupportAgents();
  const { reply, transfer, decide } = useAdminTicketActions();
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState(null);
  const [internal, setInternal] = useState(false);
  const [agent, setAgent] = useState("");

  if (!ticket) return null;

  const t = { ...ticket, ...(data ?? {}) };
  const send = async () => { if (await reply.run({ id: ticket.id, body: { message: message.trim(), attachment, is_internal: internal } })) { setMessage(""); setAttachment(null); } };
  const startTransfer = async () => { if (await transfer.run({ id: ticket.id, assignedTo: agent })) setAgent(""); };
  const incoming = t.pending_assigned_to && Number(t.pending_assigned_to) === Number(me);
  const agentName = (id) => fullName(agents.find((a) => a.id === id)) || (id ? `Admin #${id}` : "Unassigned");

  return (
    <ModalLayout open onClose={onClose} title={t.subject} caption={`${t.ticket_number} · opened ${formatDateTime(t.created_at)}`} round={8} width={MODAL_WIDTH.lg} py={5} px={5}
      actionSlot={<ActionButton variant="outline" onClick={onClose}>Close</ActionButton>}>
      <Stack gap={2.25}>
        <Stack direction="row" gap={1} flexWrap="wrap" alignItems="center">
          <Pill tone={toneFor(t.status)} dot>{statusLabel(t.status)}</Pill><Pill tone={toneFor(t.priority)}>{statusLabel(t.priority)} priority</Pill><Pill tone="neutral">{statusLabel(t.category)}</Pill>
          <Typography sx={{ fontSize: 13, color: fg.secondary }}>Assigned to <b>{agentName(t.assigned_to)}</b></Typography>
        </Stack>

        {t.pending_assigned_to && (
          <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} gap={1} sx={{ p: 1.5, borderRadius: 2, backgroundColor: alpha(palette.warning, 0.1) }}>
            <Typography sx={{ fontSize: 13.5, color: fg.primary }}>Transfer to <b>{agentName(t.pending_assigned_to)}</b> is waiting for acceptance.</Typography>
            {incoming && <Stack direction="row" gap={1}><ActionButton size="sm" disabled={decide.busy} onClick={() => decide.run({ id: ticket.id, decision: "accept" })}>Accept</ActionButton><ActionButton size="sm" variant="outline" disabled={decide.busy} onClick={() => decide.run({ id: ticket.id, decision: "decline" })}>Decline</ActionButton></Stack>}
          </Stack>
        )}

        <Stack gap={1.25} sx={{ maxHeight: 340, overflowY: "auto", pr: 0.5 }}>
          {loading ? <PanelSkeleton height={160} /> : (t.replies ?? []).length ? t.replies.map((m) => <Bubble key={m.id} m={m} />) : <Typography sx={{ color: fg.tertiary, fontSize: 14 }}>No messages yet.</Typography>}
        </Stack>

        <Stack gap={1.5} component="form" onSubmit={(e) => { e.preventDefault(); if (message.trim() && !reply.busy) send(); }}>
          <FieldInput label="Reply" multiline rows={3} value={message} onChange={setMessage} placeholder={internal ? "Internal note — only staff can see this" : "Write a reply to the customer…"} />
          <ImageField label="Attachment (optional)" value={attachment} onChange={setAttachment} size={64} />
          <SwitchField label="Internal note" hint="Hidden from the customer." checked={internal} onChange={setInternal} />
          <Stack direction="row" justifyContent="flex-end"><ActionButton type="submit" disabled={!message.trim() || reply.busy}>{reply.busy ? "Sending…" : internal ? "Add note" : "Send reply"}</ActionButton></Stack>
        </Stack>

        <Stack direction={{ xs: "column", sm: "row" }} gap={1.5} alignItems={{ sm: "flex-end" }} sx={{ pt: 1.5, borderTop: "1px solid", borderColor: "divider" }}>
          <Box sx={{ flex: 1 }}><SelectInput label="Transfer to another agent" value={agent} onChange={setAgent} placeholder="Choose an agent…" options={agents.filter((a) => a.id !== me).map((a) => ({ value: a.id, label: fullName(a) }))} /></Box>
          <ActionButton variant="outline" disabled={!agent || transfer.busy} onClick={startTransfer}>Request transfer</ActionButton>
        </Stack>
      </Stack>
    </ModalLayout>
  );
}
