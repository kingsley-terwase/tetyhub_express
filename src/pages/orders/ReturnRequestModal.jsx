import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import FormModal from "@/components/feature/FormModal";
import { FieldInput, SelectInput } from "@/components/dashboard";
import { useCreateReturn } from "@/Hooks/orders";
import { useColor } from "@/contexts/color";
import { formatMoney } from "@/lib/format";
import { palette } from "@/lib/theme";
import { ITEM_CONDITIONS, RETURN_REASONS, RETURN_TYPES, currencyOf, orderCode, orderItems } from "./orderLib";

/** Customer return request. POST /orders/:id/return */
export default function ReturnRequestModal(props) {
  return props.open ? <ReturnBody {...props} /> : null;
}

function ReturnBody({ open, onClose, order, onDone }) {
  const { fg, border } = useColor();
  const { run, busy } = useCreateReturn();
  const items = orderItems(order);
  const [picked, setPicked] = useState({});
  const [reasonType, setReasonType] = useState("change_of_mind");
  const [returnType, setReturnType] = useState("refund");
  const [condition, setCondition] = useState("good");
  const [reason, setReason] = useState("");

  const chosen = items.filter((i) => picked[i.id]);
  const toggle = (i) => setPicked((p) => ({ ...p, [i.id]: p[i.id] ? 0 : 1 }));
  const setQty = (i, q) => setPicked((p) => ({ ...p, [i.id]: Math.max(1, Math.min(i.quantity, q || 1)) }));

  const submit = async () => {
    const body = {
      reason: RETURN_REASONS.find((r) => r.value === reasonType)?.label,
      description: reason.trim(),
      return_type: returnType,
      reason_type: reasonType,
      items: chosen.map((i) => ({ order_item_id: i.id, quantity: picked[i.id], condition })),
    };
    if (await run({ orderId: order.id, body })) { onDone?.(); onClose(); }
  };

  return (
    <FormModal open={open} onClose={onClose} onSubmit={submit} busy={busy} disabled={!chosen.length || reason.trim().length < 5} title="Request a return" caption={`Order ${orderCode(order)}`} submitLabel="Send request" size="lg">
      <Box>
        <Typography sx={{ mb: 0.75, fontSize: 13, fontWeight: 600, color: fg.primary }}>What are you returning?</Typography>
        <Stack sx={{ border: `1px solid ${border.primary}`, borderRadius: 2, overflow: "hidden" }}>
          {items.map((i, idx) => (
            <Stack key={i.id} direction="row" alignItems="center" gap={1.5} sx={{ px: 1.5, py: 1.25, borderTop: idx ? `1px solid ${border.secondary}` : "none" }}>
              <input type="checkbox" checked={Boolean(picked[i.id])} onChange={() => toggle(i)} style={{ accentColor: palette.primary, width: 18, height: 18 }} />
              <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                <Typography noWrap sx={{ fontSize: 14, fontWeight: 600 }}>{i.product_name}</Typography>
                <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{formatMoney(i.price, currencyOf(order))} · bought {i.quantity}</Typography>
              </Box>
              {picked[i.id] > 0 && i.quantity > 1 && (
                <Box component="input" type="number" min={1} max={i.quantity} value={picked[i.id]} onChange={(e) => setQty(i, Number(e.target.value))} sx={{ width: 64, py: 0.75, px: 1, borderRadius: 1.5, border: `1px solid ${border.primary}`, background: "transparent", color: fg.primary }} />
              )}
            </Stack>
          ))}
        </Stack>
      </Box>
      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
        <SelectInput label="Reason" value={reasonType} onChange={setReasonType} options={RETURN_REASONS} />
        <SelectInput label="You'd like a" value={returnType} onChange={setReturnType} options={RETURN_TYPES} />
      </Box>
      <SelectInput label="Item condition" value={condition} onChange={setCondition} options={ITEM_CONDITIONS} />
      <FieldInput label="Tell us what happened" multiline rows={4} value={reason} onChange={setReason} placeholder="A few details help the seller approve your request faster." helper="At least 5 characters" />
    </FormModal>
  );
}
