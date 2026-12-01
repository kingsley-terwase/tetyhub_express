import { useMemo, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Box24Regular } from "@fluentui/react-icons";
import { ActionButton, DataTable, EmptyState, FieldInput, Pager, Panel, Pill, PillTabs } from "@/components/dashboard";
import { TableRowsSkeleton } from "@/components/skeletons";
import { useOrders } from "@/Hooks/orders";
import { useColor } from "@/contexts/color";
import { formatDate, formatMoney } from "@/lib/format";
import { statusLabel, toneFor } from "@/lib/statusTone";
import { ORDER_STATUS_FILTERS, currencyOf, itemsSummary, orderCode } from "./orderLib";

const LIMIT = 10;

/**
 * Orders list for any role. scope: customer | vendor | admin.
 * The admin API filters server-side (`order_status`); the others filter the loaded page.
 */
export default function OrdersTable({ scope, onOpen }) {
  const { fg } = useColor();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");
  const [q, setQ] = useState("");
  const { data, loading, error, refetch } = useOrders(scope, page, LIMIT, { status: scope === "admin" ? status : "all" });

  const rows = useMemo(() => {
    let list = data?.rows ?? [];
    if (scope !== "admin" && status !== "all") list = list.filter((o) => String(o.status).toLowerCase() === status);
    const term = q.trim().toLowerCase();
    return term ? list.filter((o) => `${orderCode(o)} ${itemsSummary(o)} ${o.contact_email ?? ""}`.toLowerCase().includes(term)) : list;
  }, [data, scope, status, q]);

  const open = (o) => (onOpen ? onOpen(o) : null);
  const cols = [
    { key: "order", label: "Order", render: (o) => <Box><Typography sx={{ fontWeight: 700, fontSize: 14 }}>{orderCode(o)}</Typography><Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{formatDate(o.created_at)}</Typography></Box> },
    { key: "items", label: "Items", render: (o) => <Typography noWrap sx={{ maxWidth: 240, fontSize: 14 }}>{itemsSummary(o)}</Typography> },
    ...(scope === "admin" ? [{ key: "buyer", label: "Buyer", render: (o) => <Typography sx={{ fontSize: 13.5, color: fg.secondary }}>{o.contact_email ?? `User #${o.user_id}`}</Typography> }] : []),
    { key: "payment", label: "Payment", render: (o) => <Pill tone={toneFor(o.payment_status)}>{statusLabel(o.payment_status)}</Pill> },
    { key: "status", label: "Status", render: (o) => <Pill tone={toneFor(o.status)} dot>{statusLabel(o.status)}</Pill> },
    { key: "total", label: "Total", align: "right", render: (o) => <Typography sx={{ fontWeight: 800 }}>{formatMoney(o.total, currencyOf(o))}</Typography> },
    { key: "go", label: "", align: "right", render: (o) => <ActionButton size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); open(o); }}>View</ActionButton> },
  ];

  return (
    <Stack gap={2.5}>
      <Stack direction={{ xs: "column", md: "row" }} gap={1.5} justifyContent="space-between" alignItems={{ md: "center" }}>
        <PillTabs tabs={ORDER_STATUS_FILTERS} value={status} onChange={(v) => { setStatus(v); setPage(1); }} />
        <Box sx={{ width: { xs: "100%", md: 280 } }}><FieldInput value={q} onChange={setQ} placeholder="Search this page…" /></Box>
      </Stack>
      <Panel padded={false}>
        {loading ? (
          <Box component="table" sx={{ width: "100%" }}><tbody><TableRowsSkeleton rows={6} cols={cols.length} /></tbody></Box>
        ) : error ? (
          <EmptyState icon={Box24Regular} title="We couldn't load your orders" body={error} action={<ActionButton onClick={() => refetch()}>Try again</ActionButton>} />
        ) : (
          <DataTable columns={cols} rows={rows} onRowClick={open} empty={<EmptyState icon={Box24Regular} title="No orders here" body={status === "all" ? "Orders will appear here as soon as they're placed." : "No orders match this filter on this page."} />} />
        )}
        <Pager page={page} limit={LIMIT} total={data?.total ?? 0} onChange={setPage} />
      </Panel>
    </Stack>
  );
}
