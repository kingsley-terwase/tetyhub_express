import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Add20Regular } from "@fluentui/react-icons";
import { ActionButton, DataTable, Panel, Pill } from "@/components/dashboard";
import PayModal from "@/components/ads/CampaignWizard/PayModal";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { formatDate } from "@/lib/format";
import { notification } from "@/lib/notification";
import { palette, radius, typefaces } from "@/lib/theme";
import { useAdActions, useAdCredits, useAdPayments } from "@/Hooks/ads";

const AMOUNTS = [20000, 50000, 100000, 250000];

export default function Billing() {
  const { fg, border, bg } = useColor();
  const credits = useAdCredits();
  const payments = useAdPayments().filter((p) => p.vendorId === "$me");
  const { topUp } = useAdActions();
  const [amount, setAmount] = useState(50000);
  const [pay, setPay] = useState(false);
  const cols = [
    { key: "at", label: "Date", render: (p) => formatDate(p.at) },
    { key: "n", label: "For", render: (p) => p.campaignName },
    { key: "m", label: "Method", render: (p) => <Pill tone="neutral">{p.method === "credits" ? "Ad credits" : "Card"}</Pill> },
    { key: "a", label: "Amount", align: "right", render: (p) => <b>{p.kind === "topup" ? "+ " : "− "}{formatNaira(p.amount)}</b> },
  ];
  return (
    <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", lg: "340px 1fr" }, alignItems: "start" }}>
      <Panel title="Ad credits" subtitle="Spend on any campaign. Rejected campaigns are refunded here.">
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 36, color: fg.primary }}>{formatNaira(credits)}</Typography>
        <Stack direction="row" gap={1} flexWrap="wrap" sx={{ my: 2 }}>
          {AMOUNTS.map((a) => <Box key={a} component="button" type="button" onClick={() => setAmount(a)} sx={{ px: 1.5, py: 0.75, cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: 13.5, borderRadius: radius.full, color: amount === a ? "#fff" : fg.primary, backgroundColor: amount === a ? palette.primary : bg.secondary, border: `1px solid ${amount === a ? palette.primary : border.primary}` }}>{formatNaira(a, { compact: true })}</Box>)}
        </Stack>
        <ActionButton icon={Add20Regular} onClick={() => setPay(true)}>Add {formatNaira(amount)}</ActionButton>
      </Panel>
      <Panel title="Payment history" padded={false}><DataTable columns={cols} rows={payments} rowKey="id" /></Panel>
      <PayModal open={pay} amount={amount} title="Add ad credits" onClose={() => setPay(false)} onPaid={(m) => { topUp(amount, m); setPay(false); notification.success(`${formatNaira(amount)} added to your ad credits`); }} />
    </Box>
  );
}
