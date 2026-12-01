import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { Chat24Regular } from "@fluentui/react-icons";
import { ActionButton, DataTable, EmptyState, PageHeader, Pager, Panel, PillTabs, Pill } from "@/components/dashboard";
import { TableRowsSkeleton } from "@/components/skeletons";
import { useAdminTickets, useSupportAgents } from "@/Hooks/adminDesk";
import { useColor } from "@/contexts/color";
import { formatDate, fullName } from "@/lib/format";
import { statusLabel, toneFor } from "@/lib/statusTone";
import TicketThreadModal from "./TicketThreadModal";

const LIMIT = 15;
const TABS = [{ id: "", label: "All" }, { id: "open", label: "Open" }, { id: "waiting_on_user", label: "Waiting on user" }, { id: "resolved", label: "Resolved" }, { id: "closed", label: "Closed" }];

/** Admin support desk. GET /admin/support-tickets · reply / transfer / decision in the thread modal. */
export default function SupportTicketsPage() {
  const { fg } = useColor();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState(null);
  const { data, loading, error, refetch } = useAdminTickets(page, LIMIT, status);
  const { data: agents = [] } = useSupportAgents();
  const who = (id) => (id ? fullName(agents.find((a) => a.id === id)) || `Admin #${id}` : "Unassigned");

  const cols = [
    { key: "t", label: "Ticket", render: (r) => <Box><Typography sx={{ fontWeight: 700, fontSize: 14 }}>{r.subject}</Typography><Typography sx={{ fontSize: 12, color: fg.tertiary }}>{r.ticket_number}</Typography></Box> },
    { key: "c", label: "Category", render: (r) => statusLabel(r.category) },
    { key: "p", label: "Priority", render: (r) => <Pill tone={toneFor(r.priority)}>{statusLabel(r.priority)}</Pill> },
    { key: "s", label: "Status", render: (r) => <Box><Pill tone={toneFor(r.status)} dot>{statusLabel(r.status)}</Pill>{r.pending_assigned_to && <Typography sx={{ mt: 0.5, fontSize: 11.5, color: fg.tertiary }}>Transfer pending</Typography>}</Box> },
    { key: "a", label: "Assigned to", render: (r) => who(r.assigned_to) },
    { key: "r", label: "Replies", align: "right", render: (r) => r.reply_count ?? 0 },
    { key: "u", label: "Updated", render: (r) => <Typography sx={{ fontSize: 13, whiteSpace: "nowrap" }}>{formatDate(r.updated_at ?? r.created_at)}</Typography> },
  ];

  return (
    <Box sx={{ maxWidth: 1240, mx: "auto" }}>
      <PageHeader eyebrow="Support" title="Support tickets" subtitle="Answer customers and sellers, hand tickets to a colleague, or leave an internal note." />
      <Box sx={{ mb: 2 }}><PillTabs tabs={TABS} value={status} onChange={(v) => { setStatus(v); setPage(1); }} /></Box>
      <Panel padded={false}>
        {loading ? <Box component="table" sx={{ width: "100%" }}><tbody><TableRowsSkeleton rows={6} cols={cols.length} /></tbody></Box>
          : error ? <EmptyState icon={Chat24Regular} title="We couldn't load tickets" body={error} action={<ActionButton onClick={() => refetch()}>Try again</ActionButton>} />
          : <DataTable columns={cols} rows={data?.rows ?? []} onRowClick={setOpen} empty={<EmptyState icon={Chat24Regular} title="No tickets" body="Nothing in this view right now." />} />}
        <Pager page={page} limit={LIMIT} total={data?.total ?? 0} onChange={setPage} />
      </Panel>
      {open && <TicketThreadModal key={open.id} ticket={open} onClose={() => setOpen(null)} />}
    </Box>
  );
}
