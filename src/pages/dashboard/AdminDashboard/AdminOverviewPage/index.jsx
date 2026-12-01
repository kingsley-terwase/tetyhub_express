import { Box, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Alert24Regular, Chat24Regular, ShoppingBag24Regular, Clock24Regular } from "@fluentui/react-icons";
import { ActionButton, EmptyState, PageHeader, Panel, Pill, StatCard } from "@/components/dashboard";
import { useAdminTickets } from "@/Hooks/adminDesk";
import { useUnreadCount } from "@/Hooks/notifications";
import { useOrders } from "@/Hooks/orders";
import { useAuthStore } from "@/store/auth";
import { useColor } from "@/contexts/color";
import { formatDate, formatMoney } from "@/lib/format";
import { statusLabel, toneFor } from "@/lib/statusTone";
import { currencyOf, itemsSummary, orderCode } from "@/pages/orders/orderLib";

const Row = ({ onClick, title, sub, right, first }) => {
  const { fg, border } = useColor();
  return (
    <Stack direction="row" justifyContent="space-between" alignItems="center" gap={2} onClick={onClick} sx={{ px: 2.5, py: 1.6, cursor: "pointer", borderTop: first ? "none" : `1px solid ${border.secondary}` }}>
      <Box sx={{ minWidth: 0 }}><Typography noWrap sx={{ fontWeight: 700, fontSize: 14 }}>{title}</Typography><Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{sub}</Typography></Box>
      {right}
    </Stack>
  );
};

/** Live admin landing page — everything here comes from real endpoints. */
export default function AdminOverviewPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const { data: orders } = useOrders("admin", 1, 5);
  const { data: pending } = useOrders("admin", 1, 1, { status: "pending" });
  const { data: tickets } = useAdminTickets(1, 5, "open");
  const { data: unread } = useUnreadCount();
  return (
    <Box sx={{ maxWidth: 1240, mx: "auto" }}>
      <PageHeader eyebrow="Marketplace" title={`Welcome back${user?.firstname ? `, ${user.firstname}` : ""}`} subtitle="What needs your attention right now." />
      <Box sx={{ display: "grid", gap: 2, mb: 3, gridTemplateColumns: { xs: "1fr 1fr", lg: "repeat(4, 1fr)" } }}>
        <StatCard label="Total orders" value={orders?.total ?? "—"} icon={ShoppingBag24Regular} tone="primary" onClick={() => navigate("/dashboard/admin/orders")} />
        <StatCard label="Pending orders" value={pending?.total ?? "—"} icon={Clock24Regular} tone="warning" onClick={() => navigate("/dashboard/admin/orders")} />
        <StatCard label="Open tickets" value={tickets?.total ?? "—"} icon={Chat24Regular} tone="info" onClick={() => navigate("/dashboard/admin/support-tickets")} />
        <StatCard label="Unread notifications" value={unread ?? "—"} icon={Alert24Regular} tone="accent" onClick={() => navigate("/dashboard/admin/notifications")} />
      </Box>
      <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" }, alignItems: "start" }}>
        <Panel title="Latest orders" padded={false} action={<ActionButton size="sm" variant="ghost" onClick={() => navigate("/dashboard/admin/orders")}>View all</ActionButton>}>
          {!orders?.rows?.length ? <EmptyState icon={ShoppingBag24Regular} title="No orders yet" body="New orders will appear here." />
            : orders.rows.map((o, i) => <Row key={o.id} first={!i} onClick={() => navigate(`/dashboard/admin/orders/${o.id}`)} title={`${orderCode(o)} · ${itemsSummary(o)}`} sub={`${formatDate(o.created_at)} · ${formatMoney(o.total, currencyOf(o))}`} right={<Pill tone={toneFor(o.status)} dot>{statusLabel(o.status)}</Pill>} />)}
        </Panel>
        <Panel title="Open support tickets" padded={false} action={<ActionButton size="sm" variant="ghost" onClick={() => navigate("/dashboard/admin/support-tickets")}>Open desk</ActionButton>}>
          {!tickets?.rows?.length ? <EmptyState icon={Chat24Regular} title="Inbox zero" body="No open tickets right now." />
            : tickets.rows.map((t, i) => <Row key={t.id} first={!i} onClick={() => navigate("/dashboard/admin/support-tickets")} title={t.subject} sub={`${t.ticket_number} · ${formatDate(t.created_at)}`} right={<Pill tone={toneFor(t.priority)}>{statusLabel(t.priority)}</Pill>} />)}
        </Panel>
      </Box>
    </Box>
  );
}
