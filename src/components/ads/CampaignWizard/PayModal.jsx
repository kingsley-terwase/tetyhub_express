import { useState } from "react";
import { Box, CircularProgress, Stack, Typography } from "@mui/material";
import { CheckmarkCircle48Filled, LockClosed16Regular } from "@fluentui/react-icons";
import ModalLayout from "@/layouts/ModalLayout";
import { ActionButton, FieldInput, PillTabs } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { palette } from "@/lib/theme";

function Body({ amount, onPaid }) {
  const { fg } = useColor();
  const [method, setMethod] = useState("card");
  const [phase, setPhase] = useState("form");
  const pay = () => {
    setPhase("busy");
    setTimeout(() => { setPhase("done"); setTimeout(() => onPaid(method), 1100); }, 1500);
  };
  if (phase === "busy") return <Stack alignItems="center" gap={2} sx={{ py: 6 }}><CircularProgress sx={{ color: palette.primary }} /><Typography sx={{ color: fg.secondary }}>Confirming your payment…</Typography></Stack>;
  if (phase === "done") return <Stack alignItems="center" gap={1} className="th-pop" sx={{ py: 5 }}><CheckmarkCircle48Filled style={{ color: palette.success }} /><Typography sx={{ fontWeight: 800, fontSize: 18, color: fg.primary }}>Payment received</Typography></Stack>;
  return (
    <Stack gap={2}>
      <Box sx={{ textAlign: "center", py: 1 }}><Typography sx={{ fontSize: 13, color: fg.tertiary }}>Amount due</Typography><Typography sx={{ fontWeight: 900, fontSize: 32, color: fg.primary }}>{formatNaira(amount)}</Typography></Box>
      <PillTabs value={method} onChange={setMethod} tabs={[{ id: "card", label: "Card" }, { id: "transfer", label: "Bank transfer" }]} />
      {method === "card" ? (
        <Stack gap={1.5}>
          <FieldInput label="Card number" value="4084 0840 8408 4081" onChange={() => {}} />
          <Box sx={{ display: "grid", gap: 1.5, gridTemplateColumns: "1fr 1fr" }}><FieldInput label="Expiry" value="12/30" onChange={() => {}} /><FieldInput label="CVV" value="408" onChange={() => {}} /></Box>
        </Stack>
      ) : (
        <Box sx={{ p: 2, borderRadius: "12px", backgroundColor: "rgba(15,76,167,.07)", fontSize: 14, color: fg.primary, lineHeight: 1.7 }}>Transfer to <b>TetyHub Ads · Wema Bank · 0123456789</b>. We confirm it automatically in a few seconds.</Box>
      )}
      <ActionButton onClick={pay} sx={{ py: 1.4 }} icon={LockClosed16Regular}>Pay {formatNaira(amount)}</ActionButton>
    </Stack>
  );
}

/** Demo checkout that looks like Paystack's popup. Swap for the real Paystack flow when the API is live. */
export default function PayModal({ open, amount, title = "Pay for your campaign", onClose, onPaid }) {
  return (
    <ModalLayout open={open} onClose={onClose} round={8} width={{ xs: "94%", sm: "460px" }} py={4} px={5} title={title} caption="Secured demo checkout. No real money moves.">
      <Body amount={amount} onPaid={onPaid} />
    </ModalLayout>
  );
}
