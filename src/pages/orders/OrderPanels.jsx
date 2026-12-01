import { Box, Stack, Typography } from "@mui/material";
import { ActionButton, DataTable, InfoList, Panel, Pill } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { formatMoney } from "@/lib/format";
import { statusLabel, toneFor } from "@/lib/statusTone";
import { canReview, currencyOf, orderItems } from "./orderLib";

export function ItemsPanel({ order, onReview }) {
  const { fg, border } = useColor();
  const cur = currencyOf(order);
  const cols = [
    { key: "name", label: "Product", render: (i) => (
      <Stack direction="row" gap={1.5} alignItems="center">
        <Box sx={{ width: 44, height: 44, borderRadius: 1.5, overflow: "hidden", flexShrink: 0, border: `1px solid ${border.secondary}`, backgroundColor: border.secondary }}>
          {i.thumbnail && <Box component="img" src={i.thumbnail} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover" }} />}
        </Box>
        <Typography sx={{ fontWeight: 600, fontSize: 14 }}>{i.product_name}</Typography>
      </Stack>
    ) },
    { key: "qty", label: "Qty", align: "right", render: (i) => i.quantity },
    { key: "price", label: "Price", align: "right", render: (i) => formatMoney(i.price, cur) },
    { key: "subtotal", label: "Subtotal", align: "right", render: (i) => <b>{formatMoney(i.subtotal ?? i.price * i.quantity, cur)}</b> },
    ...(onReview && canReview(order) ? [{ key: "review", label: "", align: "right", render: (i) => <ActionButton size="sm" variant="ghost" onClick={() => onReview(i)}>Review</ActionButton> }] : []),
  ];
  const groups = order.vendor_fulfillments?.length > 1 ? order.vendor_fulfillments : null;
  return (
    <Panel title="Items" padded={false}>
      {groups ? groups.map((g, idx) => (
        <Box key={g.vendor_id ?? idx} sx={{ borderTop: idx ? `1px solid ${border.primary}` : "none" }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ px: 2.5, py: 1.25 }}>
            <Typography sx={{ fontSize: 13, fontWeight: 700, color: fg.secondary }}>Package {idx + 1} · Seller #{g.vendor_id}</Typography>
            <Pill tone={toneFor(g.status)} dot>{statusLabel(g.status)}</Pill>
          </Stack>
          <DataTable columns={cols} rows={g.items ?? []} />
        </Box>
      )) : <DataTable columns={cols} rows={orderItems(order)} />}
    </Panel>
  );
}

export function TotalsPanel({ order }) {
  const { fg } = useColor();
  const cur = currencyOf(order);
  const rows = [["Subtotal", order.subtotal], ["Shipping", order.shipping_fee], ["Tax", order.tax], ["Discount", order.discount ? -Math.abs(order.discount) : 0]];
  return (
    <Panel title="Payment summary">
      <Stack gap={1.25}>
        {rows.map(([label, v]) => (
          <Stack key={label} direction="row" justifyContent="space-between"><Typography sx={{ color: fg.secondary, fontSize: 14 }}>{label}</Typography><Typography sx={{ fontSize: 14 }}>{formatMoney(v, cur)}</Typography></Stack>
        ))}
        <Stack direction="row" justifyContent="space-between" sx={{ pt: 1.5, borderTop: "1px solid", borderColor: "divider" }}><Typography sx={{ fontWeight: 800 }}>Total</Typography><Typography sx={{ fontWeight: 800, fontSize: 18 }}>{formatMoney(order.total, cur)}</Typography></Stack>
        <Stack direction="row" gap={1} alignItems="center" flexWrap="wrap">
          <Pill tone={toneFor(order.payment_status)}>{statusLabel(order.payment_status)}</Pill>
          {order.payment_method && <Typography sx={{ fontSize: 13, color: fg.tertiary, textTransform: "capitalize" }}>via {order.payment_method}</Typography>}
        </Stack>
      </Stack>
    </Panel>
  );
}

export function DeliveryPanel({ order }) {
  const a = order.shipping_address ?? {};
  return (
    <Panel title="Delivery details">
      <InfoList columns={1} items={[
        { label: "Recipient", value: [a.firstname, a.lastname].filter(Boolean).join(" ") },
        { label: "Address", value: [a.address, a.city, a.state, a.zip_code, a.country].filter(Boolean).join(", ") },
        { label: "Phone", value: a.phone ?? a.phone_one },
        { label: "Email", value: order.contact_email },
        { label: "Note", value: order.note },
      ]} />
    </Panel>
  );
}
