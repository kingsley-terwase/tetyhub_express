import { useMemo, useState } from "react";
import { Box, Typography } from "@mui/material";
import { History24Regular } from "@fluentui/react-icons";
import { ActionButton, DataTable, EmptyState, FieldInput, InfoList, PageHeader, Pager, Panel, Pill } from "@/components/dashboard";
import { TableRowsSkeleton } from "@/components/skeletons";
import FormModal from "@/components/feature/FormModal";
import { useAdminLog, useAdminLogs } from "@/Hooks/adminDesk";
import { formatDateTime, safeJson } from "@/lib/format";
import { statusLabel, toneFor } from "@/lib/statusTone";

const LIMIT = 20;
const clean = (s = "") => s.replace(/\/V\d+\/api/i, "").trim();

/** Platform audit trail. GET /admin/logs · GET /admin/logs/:id */
export default function AdminActivityLogPage() {
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null);
  const { data, loading, error, refetch } = useAdminLogs(page, LIMIT);
  const { data: detail } = useAdminLog(open?.id);
  const rows = useMemo(() => { const t = q.trim().toLowerCase(); return (data?.rows ?? []).filter((r) => !t || `${r.event} ${r.message} ${r.source} ${r.user_id}`.toLowerCase().includes(t)); }, [data, q]);
  const d = safeJson(detail?.details?.details ?? detail?.details ?? open?.details?.details ?? open?.details);

  const cols = [
    { key: "at", label: "When", render: (r) => <Typography sx={{ fontSize: 13, whiteSpace: "nowrap" }}>{formatDateTime(r.created_at)}</Typography> },
    { key: "lvl", label: "Level", render: (r) => <Pill tone={toneFor(r.level)} dot>{statusLabel(r.level)}</Pill> },
    { key: "ev", label: "Event", render: (r) => <Typography noWrap sx={{ maxWidth: 360, fontSize: 14, fontWeight: 600 }}>{clean(r.event)}</Typography> },
    { key: "src", label: "Source", render: (r) => statusLabel(r.source) },
    { key: "u", label: "User", render: (r) => (r.user_id ? `#${r.user_id}` : "System") },
  ];

  return (
    <Box sx={{ maxWidth: 1240, mx: "auto" }}>
      <PageHeader eyebrow="Platform" title="Activity log" subtitle="Everything that's happened on the platform, newest first." actions={<Box sx={{ width: 260 }}><FieldInput value={q} onChange={setQ} placeholder="Filter this page…" /></Box>} />
      <Panel padded={false}>
        {loading ? <Box component="table" sx={{ width: "100%" }}><tbody><TableRowsSkeleton rows={8} cols={cols.length} /></tbody></Box>
          : error ? <EmptyState icon={History24Regular} title="We couldn't load the log" body={error} action={<ActionButton onClick={() => refetch()}>Try again</ActionButton>} />
          : <DataTable columns={cols} rows={rows} onRowClick={setOpen} empty={<EmptyState icon={History24Regular} title="No entries" body="Nothing matches on this page." />} />}
        <Pager page={page} limit={LIMIT} total={data?.total ?? 0} onChange={setPage} />
      </Panel>
      <FormModal open={Boolean(open)} onClose={() => setOpen(null)} title="Log entry" caption={open ? formatDateTime(open.created_at) : undefined}>
        <InfoList columns={1} items={[
          { label: "Event", value: clean(open?.event) }, { label: "Message", value: clean(open?.message) },
          { label: "Level", value: statusLabel(open?.level) }, { label: "Source", value: statusLabel(open?.source) },
          { label: "User", value: open?.user_id ? `#${open.user_id}` : "System" },
          { label: "Status code", value: d.statusCode ?? open?.status_code }, { label: "Role", value: d.role },
          { label: "Request ID", value: d.requestId ?? open?.request_id },
        ]} />
      </FormModal>
    </Box>
  );
}
