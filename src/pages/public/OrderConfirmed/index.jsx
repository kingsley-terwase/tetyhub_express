import { useEffect, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { CheckmarkCircle48Filled, Clock24Regular } from "@fluentui/react-icons";
import { ActionButton, Panel, PanelSkeleton } from "@/components/dashboard";
import { useOrder, useOrders } from "@/Hooks/orders";
import { useColor } from "@/contexts/color";
import { formatMoney } from "@/lib/format";
import { palette, typefaces } from "@/lib/theme";
import { DeliveryPanel, ItemsPanel, TotalsPanel } from "@/pages/orders/OrderPanels";
import OrderTracker from "@/pages/orders/OrderTracker";
import { currencyOf, orderCode } from "@/pages/orders/orderLib";

const PENDING = /^(pending|unpaid|awaiting_payment)$/i;
const POLL_MS = 4000;
const MAX_POLLS = 15; // ~1 minute of waiting for the gateway webhook, then we stop

const readPending = () => { try { return sessionStorage.getItem("th_pending_order"); } catch { return null; } };
const clearPending = () => { try { sessionStorage.removeItem("th_pending_order"); } catch { /* ignore */ } };

/**
 * Landing page after checkout / Paystack (the app root forwards ?reference= here).
 * Order id comes from router state, ?order=, the id remembered before leaving for Paystack, or —
 * as a last resort — the customer's most recent order. While the payment is still settling the page
 * re-checks every few seconds, then offers live tracking.
 */
export default function OrderConfirmedPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const { fg } = useColor();
  const [polls, setPolls] = useState(0);

  const explicit = location.state?.orderId ?? params.get("order") ?? params.get("order_id") ?? readPending();
  const { data: latest, loading: loadingLatest } = useOrders("customer", 1, 1, {}, { enabled: !explicit });
  const orderId = explicit ?? latest?.rows?.[0]?.id;

  const [waiting, setWaiting] = useState(true);
  const { data: order, loading } = useOrder("customer", orderId, { refetchInterval: waiting ? POLL_MS : false });
  const reference = params.get("reference") ?? params.get("trxref");
  const busy = loading || (!explicit && loadingLatest);
  const settling = Boolean(order) && PENDING.test(String(order.status ?? ""));

  useEffect(() => {
    if (!order) return;
    if (!settling) { setWaiting(false); clearPending(); return; }
    setPolls((n) => n + 1);
  }, [order, settling]);
  useEffect(() => { if (polls >= MAX_POLLS) setWaiting(false); }, [polls]);

  const confirmed = Boolean(order) && !settling;
  const Icon = confirmed ? CheckmarkCircle48Filled : Clock24Regular;

  return (
    <Box sx={{ maxWidth: 1000, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 5, md: 8 } }}>
      <Stack alignItems="center" textAlign="center" sx={{ mb: 4 }}>
        <Icon style={{ fontSize: 72, width: 72, height: 72, color: confirmed ? palette.success : palette.primary }} />
        <Typography component="h1" sx={{ mt: 1.5, fontFamily: typefaces.display, fontWeight: 800, fontSize: { xs: 26, md: 36 }, color: fg.primary }}>
          {confirmed ? "Payment successful — order confirmed" : "Confirming your payment…"}
        </Typography>
        <Typography sx={{ mt: 1, maxWidth: 560, fontSize: 15, color: fg.secondary, lineHeight: 1.6 }}>
          {order ? (
            <>Order <b style={{ color: fg.primary }}>{orderCode(order)}</b> for <b style={{ color: fg.primary }}>{formatMoney(order.total, currencyOf(order))}</b> {confirmed ? "is confirmed. We've emailed you the details and the sellers have been notified." : "has been placed. This usually takes a few seconds."}</>
          ) : "Your payment is being confirmed. Your order will appear in your account in a moment."}
          {reference && <Box component="span" sx={{ display: "block", mt: 0.5, fontSize: 12.5, color: fg.tertiary }}>Payment reference: {reference}</Box>}
        </Typography>
        <Stack direction="row" gap={1.25} sx={{ mt: 3 }} flexWrap="wrap" justifyContent="center">
          {order && <ActionButton onClick={() => navigate(`/track-order?order=${order.id}`)}>Track order</ActionButton>}
          <ActionButton variant="outline" onClick={() => navigate("/account?section=orders")}>My orders</ActionButton>
          <ActionButton variant="ghost" onClick={() => navigate("/categories")}>Keep shopping</ActionButton>
        </Stack>
      </Stack>

      {busy ? <PanelSkeleton height={240} /> : order && (
        <Stack gap={2.5}>
          <Panel title="Where your order is"><OrderTracker status={order.status} /></Panel>
          <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", md: "1.6fr 1fr" }, alignItems: "start" }}>
            <ItemsPanel order={order} />
            <Stack gap={2.5}>
              <Panel padded={false} sx={{ border: 0, boxShadow: "none", background: "none" }}><TotalsPanel order={order} /></Panel>
              <DeliveryPanel order={order} />
            </Stack>
          </Box>
        </Stack>
      )}
    </Box>
  );
}
