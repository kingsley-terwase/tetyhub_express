import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { History24Regular } from "@fluentui/react-icons";
import { DataTable, EmptyState, InfoList, Pager, Panel, PanelSkeleton } from "@/components/dashboard";
import FormModal from "@/components/feature/FormModal";
import { useActivityLogs } from "@/Hooks/account";
import { useApiQuery } from "@/Hooks/api";
import { activityApi } from "@/services/api";
import { useColor } from "@/contexts/color";
import { formatDateTime, safeJson } from "@/lib/format";

const LIMIT = 15;
const prettyAction = (a = "") => a.replace(/\/V\d+\/api/i, "").replace(/\s+/g, " ").trim();

/** The signed-in user's own activity trail. GET /activity-logs · GET /activity-logs/:id */
export default function ActivityPanel() {
  const { fg } = useColor();
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(null);
  const { data, loading, error } = useActivityLogs(page, LIMIT);
  const { data: detail } = useApiQuery(["activity-item", open?.id], () => activityApi.get(open.id), { enabled: Boolean(open) });
  const d = safeJson(detail?.details ?? open?.details);
  return (
    <Panel title="Recent activity" subtitle="Actions taken on your account." padded={false}>
      {loading ? <Box sx={{ p: 2.5 }}><PanelSkeleton height={220} /></Box> : error ? <Typography sx={{ p: 2.5, color: fg.secondary }}>{error}</Typography> : (
        <DataTable onRowClick={setOpen} rows={data?.rows ?? []} empty={<EmptyState icon={History24Regular} title="No activity yet" body="Things you do on TetyHub will be listed here." />} columns={[
          { key: "action", label: "Action", render: (r) => <Typography sx={{ fontWeight: 600, fontSize: 14 }}>{prettyAction(r.action)}</Typography> },
          { key: "at", label: "When", render: (r) => <Typography sx={{ fontSize: 13.5, color: fg.secondary, whiteSpace: "nowrap" }}>{formatDateTime(r.created_at)}</Typography> },
        ]} />
      )}
      <Pager page={page} limit={LIMIT} total={data?.total ?? 0} onChange={setPage} />
      <FormModal open={Boolean(open)} onClose={() => setOpen(null)} title="Activity details" caption={open ? formatDateTime(open.created_at) : undefined}>
        <InfoList columns={1} items={[{ label: "Action", value: prettyAction(open?.action) }, { label: "Status code", value: d.statusCode }, { label: "Role", value: d.role }, { label: "Request ID", value: d.requestId }]} />
      </FormModal>
    </Panel>
  );
}
