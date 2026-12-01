import { Box, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft24Regular, ArrowUndo24Regular } from "@fluentui/react-icons";
import { ActionButton, DataTable, EmptyState, InfoList, PageHeader, Pager, Panel, PanelSkeleton, Pill } from "@/components/dashboard";
import { TableRowsSkeleton } from "@/components/skeletons";
import { useReturn, useReturns } from "@/Hooks/orders";
import { useColor } from "@/contexts/color";
import { formatDate, formatDateTime, formatMoney } from "@/lib/format";
import { statusLabel, toneFor } from "@/lib/statusTone";

const LIMIT = 10;
const reasonLabel = (r) => statusLabel(r.reason_type ?? r.reason);

/** Customer's return requests. GET /returns */
export function ReturnsListPage({ detailPath, ordersPath, embedded = false }) {
  const navigate = useNavigate();
  const { fg } = useColor();
  const [page, setPage] = useState(1);
  const { data, loading, error, refetch } = useReturns(page, LIMIT);
  const cols = [
    { key: "id", label: "Return", render: (r) => <Box><Typography sx={{ fontWeight: 700, fontSize: 14 }}>RET-{r.id}</Typography><Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{formatDate(r.created_at)}</Typography></Box> },
    { key: "items", label: "Items", render: (r) => (r.items ?? []).map((i) => `${i.product_name} ×${i.quantity}`).join(", ") || "—" },
    { key: "reason", label: "Reason", render: reasonLabel },
    { key: "status", label: "Status", render: (r) => <Pill tone={toneFor(r.status)} dot>{statusLabel(r.status)}</Pill> },
    { key: "refund", label: "Refund", align: "right", render: (r) => <b>{formatMoney(r.refund_amount)}</b> },
  ];
  return (
    <Box sx={{ maxWidth: embedded ? "none" : 1180, mx: "auto" }}>
      <PageHeader eyebrow={embedded ? undefined : "My account"} title="My returns" subtitle="Follow the progress of every return and refund you've asked for." actions={<ActionButton variant="outline" onClick={() => navigate(ordersPath)}>Go to orders</ActionButton>} />
      <Panel padded={false}>
        {loading ? <Box component="table" sx={{ width: "100%" }}><tbody><TableRowsSkeleton rows={5} cols={cols.length} /></tbody></Box>
          : error ? <EmptyState icon={ArrowUndo24Regular} title="We couldn't load your returns" body={error} action={<ActionButton onClick={() => refetch()}>Try again</ActionButton>} />
          : <DataTable columns={cols} rows={data?.rows ?? []} onRowClick={(r) => navigate(detailPath(r.id))} empty={<EmptyState icon={ArrowUndo24Regular} title="No returns yet" body="If something isn't right with a delivered order, open it and choose “Request a return”." action={<ActionButton onClick={() => navigate(ordersPath)}>View my orders</ActionButton>} />} />}
        <Pager page={page} limit={LIMIT} total={data?.total ?? 0} onChange={setPage} />
      </Panel>
    </Box>
  );
}

/** One return. GET /returns/:id */
export function ReturnDetailPage({ backPath, orderPath }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: r, loading, error } = useReturn(id);
  const back = <ActionButton variant="outline" icon={ArrowLeft24Regular} onClick={() => navigate(backPath)}>All returns</ActionButton>;
  if (loading) return <Box sx={{ maxWidth: 900, mx: "auto" }}><PanelSkeleton height={380} /></Box>;
  if (error || !r) return <Box sx={{ maxWidth: 900, mx: "auto" }}><Panel><EmptyState icon={ArrowUndo24Regular} title="Return not found" body={error ?? "We couldn't find that return request."} action={back} /></Panel></Box>;
  return (
    <Box sx={{ maxWidth: 900, mx: "auto" }}>
      <PageHeader eyebrow={`Requested ${formatDateTime(r.created_at)}`} title={`Return RET-${r.id}`} subtitle={<Pill tone={toneFor(r.status)} dot>{statusLabel(r.status)}</Pill>} actions={<>{back}{r.order_id && <ActionButton variant="outline" onClick={() => navigate(orderPath(r.order_id))}>View order</ActionButton>}</>} />
      <Stack gap={2.5}>
        <Panel title="Summary"><InfoList items={[
          { label: "Reason", value: reasonLabel(r) },
          { label: "Type", value: statusLabel(r.return_type) },
          { label: "Refund amount", value: formatMoney(r.refund_amount) },
          { label: "Refund status", value: <Pill tone={toneFor(r.refund_status)}>{statusLabel(r.refund_status)}</Pill> },
          { label: "Return window ends", value: r.return_window_expires_at && formatDate(r.return_window_expires_at) },
          { label: "Approved", value: r.approved_at && formatDateTime(r.approved_at) },
          { label: "Completed", value: r.completed_at && formatDateTime(r.completed_at) },
          { label: "Refund reference", value: r.refund_reference },
          { label: "Your note", value: r.description },
          { label: "Seller's note", value: r.vendor_notes },
          { label: "TetyHub note", value: r.admin_notes },
        ]} /></Panel>
        <Panel title="Items being returned" padded={false}><DataTable rowKey="id" columns={[
          { key: "n", label: "Product", render: (i) => <b>{i.product_name}</b> },
          { key: "q", label: "Qty", align: "right", render: (i) => i.quantity },
          { key: "c", label: "Condition", render: (i) => statusLabel(i.condition) },
          { key: "p", label: "Unit price", align: "right", render: (i) => formatMoney(i.unit_price) },
        ]} rows={r.items ?? []} /></Panel>
      </Stack>
    </Box>
  );
}
