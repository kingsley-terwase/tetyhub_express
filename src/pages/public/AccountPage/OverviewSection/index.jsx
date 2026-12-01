// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { Box24Regular, Heart24Regular, Mail24Regular, ArrowUndo24Regular, Location24Regular } from "@fluentui/react-icons";
import { ActionButton, EmptyState, PageHeader, Panel, Pill, StatCard } from "@/components/dashboard";
import { useProfile } from "@/Hooks/account";
import { useUnreadCount } from "@/Hooks/notifications";
import { useOrders, useReturns } from "@/Hooks/orders";
import { useApiQuery } from "@/Hooks/api";
import { fetchResult } from "@/services/api";
import { useAuthStore } from "@/store/auth";
import { useColor } from "@/contexts/color";
import { formatDate, formatMoney, fullName } from "@/lib/format";
import { statusLabel, toneFor } from "@/lib/statusTone";
import { currencyOf, itemsSummary, orderCode } from "@/pages/orders/orderLib";

/** Live summary: counts, latest orders, default address. */
export default function OverviewSection({ setActiveSection, navigate }) {
  const { fg, border } = useColor();
  const user = useAuthStore((s) => s.user);
  const { data: profile } = useProfile();
  const { data: orders, loading: loadingOrders } = useOrders("customer", 1, 3);
  const { data: returns } = useReturns(1, 1);
  const { data: unread } = useUnreadCount();
  const { data: wish } = useApiQuery(["wishlist", "count"], async () => { const r = await fetchResult("/wishlist/items", { limit: 1, offset: 0 }); return r?.item_count ?? r?.items?.length ?? 0; });
  const addr = (profile?.addresses ?? []).find((a) => a.is_default) ?? profile?.addresses?.[0];
  const first = (profile?.firstname ?? user?.firstname ?? "there").split(" ")[0];

  return (
    <Box>
      <PageHeader title={`Hi, ${first} 👋`} subtitle="Here's what's happening with your account." />
      <Box sx={{ display: "grid", gap: 2, mb: 3, gridTemplateColumns: { xs: "1fr 1fr", lg: "repeat(4, 1fr)" } }}>
        <StatCard label="Orders" value={orders?.total ?? "—"} icon={Box24Regular} tone="primary" onClick={() => setActiveSection("orders")} />
        <StatCard label="Returns" value={returns?.total ?? "—"} icon={ArrowUndo24Regular} tone="accent" onClick={() => setActiveSection("returns")} />
        <StatCard label="Unread" value={unread ?? "—"} icon={Mail24Regular} tone="info" hint="notifications" onClick={() => setActiveSection("inbox")} />
        <StatCard label="Wishlist" value={wish ?? "—"} icon={Heart24Regular} tone="success" onClick={() => setActiveSection("wishlist")} />
      </Box>
      <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.6fr) minmax(0, 1fr)" }, alignItems: "start" }}>
        <Panel title="Recent orders" action={<ActionButton size="sm" variant="ghost" onClick={() => setActiveSection("orders")}>View all</ActionButton>} padded={false}>
          {loadingOrders ? <Box sx={{ p: 2.5, color: fg.tertiary }}>Loading…</Box> : !orders?.rows?.length
            ? <EmptyState icon={Box24Regular} title="No orders yet" body="When you place an order it will show up here." action={<ActionButton onClick={() => navigate("/categories")}>Start shopping</ActionButton>} />
            : orders.rows.map((o, i) => (
              <Stack key={o.id} direction="row" alignItems="center" justifyContent="space-between" gap={2} onClick={() => navigate(`/account/orders/${o.id}`)} sx={{ px: 2.5, py: 1.75, cursor: "pointer", borderTop: i ? `1px solid ${border.secondary}` : "none" }}>
                <Box sx={{ minWidth: 0 }}><Typography noWrap sx={{ fontWeight: 700, fontSize: 14 }}>{orderCode(o)} · {itemsSummary(o)}</Typography><Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{formatDate(o.created_at)} · {formatMoney(o.total, currencyOf(o))}</Typography></Box>
                <Pill tone={toneFor(o.status)} dot>{statusLabel(o.status)}</Pill>
              </Stack>
            ))}
        </Panel>
        <Panel title="Default address" action={<ActionButton size="sm" variant="ghost" onClick={() => setActiveSection("addresses")}>Manage</ActionButton>}>
          {addr ? <Typography sx={{ fontSize: 14, color: fg.secondary, lineHeight: 1.7 }}><b style={{ color: fg.primary }}>{fullName(addr)}</b><br />{addr.address}<br />{[addr.city, addr.state].filter(Boolean).join(", ")}<br />{addr.phone_one}</Typography>
            : <EmptyState icon={Location24Regular} title="No address saved" body="Add one to speed up checkout." action={<ActionButton onClick={() => setActiveSection("addresses")}>Add address</ActionButton>} />}
        </Panel>
      </Box>
    </Box>
  );
}
