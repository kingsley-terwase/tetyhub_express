import { Box, Stack, Typography } from "@mui/material";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { CheckmarkCircle48Filled } from "@fluentui/react-icons";
import { ActionButton, Panel, PanelSkeleton } from "@/components/dashboard";
import { useOrder, useOrders } from "@/Hooks/orders";
import { useColor } from "@/contexts/color";
import { formatMoney } from "@/lib/format";
import { palette, typefaces } from "@/lib/theme";
import { ItemsPanel, TotalsPanel } from "@/pages/orders/OrderPanels";
import { currencyOf, orderCode } from "@/pages/orders/orderLib";

/**
 * Landing page after checkout / Paystack. Shows the REAL order:
 * id from router state (in-app) or ?order= / ?order_id= (gateway redirect); with only a payment
 * reference we fall back to the signed-in customer's most recent order. No placeholder data.
 */
export default function OrderConfirmedPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const { fg } = useColor();
  const explicit = location.state?.orderId ?? params.get("order") ?? params.get("order_id");
  const { data: latest, loading: loadingLatest } = useOrders("customer", 1, 1);
  const orderId = explicit ?? latest?.rows?.[0]?.id;
  const { data: order, loading } = useOrder("customer", orderId);
  const reference = params.get("reference") ?? params.get("trxref");
  const busy = loading || (!explicit && loadingLatest);

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 5, md: 8 } }}>
      <Stack alignItems="center" textAlign="center" sx={{ mb: 4 }}>
        <CheckmarkCircle48Filled style={{ fontSize: 72, color: palette.success }} />
        <Typography component="h1" sx={{ mt: 1.5, fontFamily: typefaces.display, fontWeight: 800, fontSize: { xs: 26, md: 36 }, color: fg.primary }}>Thank you — order received</Typography>
        <Typography sx={{ mt: 1, maxWidth: 520, fontSize: 15, color: fg.secondary, lineHeight: 1.6 }}>
          {order ? <>Order <b style={{ color: fg.primary }}>{orderCode(order)}</b> for <b style={{ color: fg.primary }}>{formatMoney(order.total, currencyOf(order))}</b> is confirmed. We've emailed you the details.</> : "Your payment is being confirmed. Your order will appear in your account in a moment."}
          {reference && <Box component="span" sx={{ display: "block", mt: 0.5, fontSize: 12.5, color: fg.tertiary }}>Payment reference: {reference}</Box>}
        </Typography>
        <Stack direction="row" gap={1.25} sx={{ mt: 3 }} flexWrap="wrap" justifyContent="center">
          {order && <ActionButton onClick={() => navigate(`/track-order?order=${order.id}`)}>Track order</ActionButton>}
          <ActionButton variant="outline" onClick={() => navigate("/account?section=orders")}>My orders</ActionButton>
          <ActionButton variant="ghost" onClick={() => navigate("/categories")}>Keep shopping</ActionButton>
        </Stack>
      </Stack>
      {busy ? <PanelSkeleton height={240} /> : order && (
        <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", md: "1.6fr 1fr" }, alignItems: "start" }}>
          <ItemsPanel order={order} />
          <Panel padded={false} sx={{ border: 0, boxShadow: "none", background: "none" }}><TotalsPanel order={order} /></Panel>
        </Box>
      )}
    </Box>
  );
}
