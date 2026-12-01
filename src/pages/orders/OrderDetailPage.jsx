import { useState } from "react";
import { Box, Stack } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft24Regular, Box24Regular } from "@fluentui/react-icons";
import { ActionButton, EmptyState, PageHeader, Panel, PanelSkeleton, Pill } from "@/components/dashboard";
import { ReviewModal } from "@/components/feature";
import { useOrder } from "@/Hooks/orders";
import { formatDateTime } from "@/lib/format";
import { statusLabel, toneFor } from "@/lib/statusTone";
import OrderTimeline from "./OrderTimeline";
import ReturnRequestModal from "./ReturnRequestModal";
import { DeliveryPanel, ItemsPanel, TotalsPanel } from "./OrderPanels";
import { canReturn, orderCode } from "./orderLib";

/**
 * One order. scope: customer | vendor | admin. `base` is where "back" and "returns" live.
 * Used by the dashboards and by /account/orders/:id.
 */
export default function OrderDetailPage({ scope = "customer", backPath, returnsPath, trackPath }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: order, loading, error, refetch } = useOrder(scope, id);
  const [returning, setReturning] = useState(false);
  const [reviewing, setReviewing] = useState(null);

  const back = <ActionButton variant="outline" icon={ArrowLeft24Regular} onClick={() => navigate(backPath)}>Back to orders</ActionButton>;

  if (loading) return <Box sx={{ maxWidth: 1100, mx: "auto" }}><PanelSkeleton height={420} /></Box>;
  if (error || !order) return <Box sx={{ maxWidth: 1100, mx: "auto" }}><Panel><EmptyState icon={Box24Regular} title="We couldn't find that order" body={error ?? "It may have been removed, or it belongs to another account."} action={<Stack direction="row" gap={1}>{back}<ActionButton onClick={() => refetch()}>Retry</ActionButton></Stack>} /></Panel></Box>;

  const history = (order.vendor_fulfillments ?? []).flatMap((f) => f.status_history ?? []);
  const isCustomer = scope === "customer";

  return (
    <Box sx={{ maxWidth: 1100, mx: "auto" }}>
      <PageHeader
        eyebrow={`Placed ${formatDateTime(order.created_at)}`}
        title={`Order ${orderCode(order)}`}
        subtitle={<Pill tone={toneFor(order.status)} dot>{statusLabel(order.status)}</Pill>}
        actions={<>
          {back}
          {isCustomer && trackPath && <ActionButton variant="outline" onClick={() => navigate(`${trackPath}?order=${order.id}`)}>Track order</ActionButton>}
          {isCustomer && canReturn(order) && <ActionButton variant="accent" onClick={() => setReturning(true)}>Request a return</ActionButton>}
        </>}
      />
      <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.7fr) minmax(0, 1fr)" }, alignItems: "start" }}>
        <Stack gap={2.5}>
          <ItemsPanel order={order} onReview={isCustomer ? setReviewing : undefined} />
          <Panel title="Order history"><OrderTimeline events={history.length ? history : [{ status: order.status, note: "Latest status", created_at: order.updated_at ?? order.created_at }]} /></Panel>
        </Stack>
        <Stack gap={2.5}><TotalsPanel order={order} /><DeliveryPanel order={order} /></Stack>
      </Box>
      {isCustomer && <ReturnRequestModal open={returning} onClose={() => setReturning(false)} order={order} onDone={() => returnsPath && navigate(returnsPath)} />}
      {isCustomer && <ReviewModal open={Boolean(reviewing)} onClose={() => setReviewing(null)} kind="product" id={reviewing?.product_id} name={reviewing?.product_name} />}
    </Box>
  );
}
