import { Box, Stack, Typography } from "@mui/material";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Box24Regular } from "@fluentui/react-icons";
import { ActionButton, DataTable, EmptyState, PageHeader, Panel, PanelSkeleton, Pill } from "@/components/dashboard";
import { useOrder, useOrders } from "@/Hooks/orders";
import { useColor } from "@/contexts/color";
import { formatDate, formatMoney } from "@/lib/format";
import { statusLabel, toneFor } from "@/lib/statusTone";
import OrderTimeline from "@/pages/orders/OrderTimeline";
import OrderTracker from "@/pages/orders/OrderTracker";
import { DeliveryPanel, ItemsPanel } from "@/pages/orders/OrderPanels";
import { currencyOf, itemsSummary, orderCode } from "@/pages/orders/orderLib";

/** Live order tracking: /track-order?order=ID (or pick from your recent orders). */
export default function TrackOrderPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const { fg } = useColor();
  const orderId = params.get("order") ?? location.state?.orderId;
  const { data: order, loading, error } = useOrder("customer", orderId);
  const { data: recent, loading: loadingRecent } = useOrders("customer", 1, 8);

  const shell = (children) => <Box sx={{ maxWidth: 1100, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 3, md: 5 } }}>{children}</Box>;

  if (!orderId) {
    return shell(<>
      <PageHeader eyebrow="Orders" title="Track an order" subtitle="Choose an order to see where it is right now." />
      <Panel padded={false}>
        {loadingRecent ? <Box sx={{ p: 2.5 }}><PanelSkeleton height={200} /></Box> : (
          <DataTable rows={recent?.rows ?? []} onRowClick={(o) => navigate(`/track-order?order=${o.id}`)} empty={<EmptyState icon={Box24Regular} title="No orders to track" body="Once you place an order you can follow it here." action={<ActionButton onClick={() => navigate("/categories")}>Start shopping</ActionButton>} />}
            columns={[
              { key: "n", label: "Order", render: (o) => <b>{orderCode(o)}</b> },
              { key: "i", label: "Items", render: itemsSummary },
              { key: "d", label: "Placed", render: (o) => formatDate(o.created_at) },
              { key: "s", label: "Status", render: (o) => <Pill tone={toneFor(o.status)} dot>{statusLabel(o.status)}</Pill> },
              { key: "t", label: "Total", align: "right", render: (o) => formatMoney(o.total, currencyOf(o)) },
            ]} />
        )}
      </Panel>
    </>);
  }
  if (loading) return shell(<PanelSkeleton height={380} />);
  if (error || !order) return shell(<Panel><EmptyState icon={Box24Regular} title="We couldn't find that order" body={error ?? "Check the order number or sign in with the account that placed it."} action={<ActionButton onClick={() => navigate("/track-order")}>Choose another order</ActionButton>} /></Panel>);

  const history = (order.vendor_fulfillments ?? []).flatMap((f) => f.status_history ?? []);
  return shell(<>
    <PageHeader eyebrow={`Placed ${formatDate(order.created_at)}`} title={`Order ${orderCode(order)}`} subtitle={<Pill tone={toneFor(order.status)} dot>{statusLabel(order.status)}</Pill>}
      actions={<><ActionButton variant="outline" onClick={() => navigate("/track-order")}>Other orders</ActionButton><ActionButton onClick={() => navigate(`/account/orders/${order.id}`)}>View full order</ActionButton></>} />
    <Stack gap={2.5}>
      <Panel><OrderTracker status={order.status} /></Panel>
      <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.5fr) minmax(0, 1fr)" }, alignItems: "start" }}>
        <Stack gap={2.5}>
          <ItemsPanel order={order} />
          <Panel title="Tracking history"><OrderTimeline events={history.length ? history : [{ status: order.status, note: "Latest status", created_at: order.updated_at ?? order.created_at }]} /></Panel>
        </Stack>
        <Stack gap={2.5}>
          <DeliveryPanel order={order} />
          <Panel title="Need help with this order?"><Typography sx={{ fontSize: 14, color: fg.secondary, lineHeight: 1.6, mb: 2 }}>Our support team can look into delays, missing items or delivery problems.</Typography><ActionButton variant="outline" onClick={() => navigate("/support")}>Contact support</ActionButton></Panel>
        </Stack>
      </Box>
    </Stack>
  </>);
}
