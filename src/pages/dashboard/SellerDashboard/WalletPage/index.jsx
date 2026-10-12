import { useVendorWallet } from "@/Hooks/vendor";
import { useColor } from "@/contexts/color";
import { useState, useEffect } from "react";
import { Typography, Box, Stack } from "@mui/material";
import { formatWhen, Pill, PageHeader, ActionButton, StatCard, Panel, PanelSkeleton, DataTable } from "@/components/dashboard";
import { palette, typefaces, radius } from "@/lib/theme";
import { formatNaira, rules } from "@/config/platform";
import { Wallet24Regular, LockClosed24Regular, BuildingBank24Regular, Money24Filled, CheckmarkCircle24Filled } from "@fluentui/react-icons";
import { alpha } from "@/config/brand";
import { LEDGER_TONE, FLOW } from "./data";
import WithdrawDialog from "./WithdrawDialog";

export default function WalletPage() {
  const { data, loading } = useVendorWallet();
  const { fg, border } = useColor();
  const [wallet, setWallet] = useState(null);
  const [withdrawing, setWithdrawing] = useState(false);

  useEffect(() => { if (data?.wallet) setWallet(data.wallet); }, [data]);

  const ledgerCols = [
    { key: "at", label: "Date", render: (r) => <Typography sx={{ fontSize: 13.5, color: fg.secondary, whiteSpace: "nowrap" }}>{formatWhen(r.at)}</Typography> },
    { key: "label", label: "Activity", render: (r) => <Typography sx={{ fontSize: 14, fontWeight: 500 }}>{r.label}</Typography> },
    { key: "status", label: "Status", render: (r) => <Pill tone={LEDGER_TONE[r.status].tone}>{LEDGER_TONE[r.status].label}</Pill> },
    { key: "amount", label: "Amount", align: "right", render: (r) => <Typography sx={{ fontWeight: 700, fontSize: 14, color: r.amount < 0 ? fg.secondary : r.amount > 0 ? palette.success : fg.tertiary }}>{r.amount === 0 ? "—" : `${r.amount > 0 ? "+" : "−"} ${formatNaira(Math.abs(r.amount))}`}</Typography> },
  ];

  return (
    <Box sx={{ maxWidth: 1180, mx: "auto" }}>
      <PageHeader
        eyebrow="Money"
        title="Wallet & payouts"
        subtitle="Every naira, from the moment a buyer pays to the moment it reaches your bank."
        actions={<ActionButton variant="accent" icon={Wallet24Regular} disabled={!wallet || wallet.available < 1000} onClick={() => setWithdrawing(true)}>Withdraw</ActionButton>}
      />

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", xl: "repeat(4, 1fr)" }, gap: 2.5, mb: 3 }}>
        <StatCard loading={loading || !wallet} label="Available" value={wallet ? formatNaira(wallet.available) : "—"} hint="Ready to withdraw" icon={Wallet24Regular} tone="success" />
        <StatCard loading={loading || !wallet} label="In escrow" value={wallet ? formatNaira(wallet.pendingEscrow) : "—"} hint="Buyer paid, not yet released" icon={LockClosed24Regular} tone="accent" />
        <StatCard loading={loading || !wallet} label="Payout pending" value={wallet ? formatNaira(wallet.releasedAwaitingPayout) : "—"} hint={`Inside the ${rules.payoutDelayHours.min}–${rules.payoutDelayHours.max}h window`} icon={BuildingBank24Regular} tone="info" />
        <StatCard loading={loading || !wallet} label="Lifetime earned" value={wallet ? formatNaira(wallet.lifetimeEarned, { compact: true }) : "—"} hint={wallet ? `${formatNaira(wallet.lifetimeCommission, { compact: true })} commission paid` : ""} icon={Money24Filled} tone="primary" />
      </Box>

      <Panel title="How your money moves" sx={{ mb: 3 }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" }, gap: 2 }}>
          {FLOW.map((s, i) => (
            <Stack key={s.title} direction="row" gap={1.5} alignItems="flex-start">
              <Box sx={{ width: 30, height: 30, flexShrink: 0, borderRadius: "50%", display: "grid", placeItems: "center", fontFamily: typefaces.display, fontWeight: 800, fontSize: 13, color: "#fff", backgroundColor: palette.primary }}>{i + 1}</Box>
              <Box>
                <Typography sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: 14.5 }}>{s.title}</Typography>
                <Typography sx={{ fontSize: 13, color: fg.secondary, lineHeight: 1.5 }}>{s.body}</Typography>
              </Box>
            </Stack>
          ))}
        </Box>
      </Panel>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.8fr) minmax(0, 1fr)" }, gap: 2.5 }}>
        {loading ? <PanelSkeleton height={380} /> : (
          <Panel title="Activity" subtitle="Escrow, releases, commission and payouts" padded={false}>
            <DataTable columns={ledgerCols} rows={data?.ledger ?? []} />
          </Panel>
        )}

        <Stack gap={2.5}>
          {wallet && (
            <Panel title="Payout account">
              <Stack direction="row" gap={1.5} alignItems="center">
                <Box sx={{ width: 44, height: 44, borderRadius: radius[5], display: "grid", placeItems: "center", color: palette.primary, backgroundColor: alpha(palette.primary, 0.1) }}><BuildingBank24Regular style={{ fontSize: 24 }} /></Box>
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: 15 }}>{wallet.bank.bankName} ••{wallet.bank.last4}</Typography>
                  <Typography sx={{ fontSize: 13, color: fg.secondary }}>{wallet.bank.accountName}</Typography>
                </Box>
              </Stack>
              <Stack direction="row" gap={0.75} alignItems="center" sx={{ mt: 2, color: palette.success }}>
                <CheckmarkCircle24Filled style={{ fontSize: 18 }} />
                <Typography sx={{ fontSize: 13, fontWeight: 600 }}>Name matches your verified ID</Typography>
              </Stack>
            </Panel>
          )}
          <Panel title="Payout history" padded={false}>
            <Stack>
              {(data?.payouts ?? []).map((p, i) => (
                <Stack key={p.id} direction="row" justifyContent="space-between" alignItems="center" sx={{ px: 2.5, py: 1.5, borderTop: i === 0 ? "none" : `1px solid ${border.secondary}` }}>
                  <Box>
                    <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{formatNaira(p.amount)}</Typography>
                    <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{p.ref} · {formatWhen(p.at)}</Typography>
                  </Box>
                  <Pill tone="success">Paid</Pill>
                </Stack>
              ))}
            </Stack>
          </Panel>
        </Stack>
      </Box>

      {withdrawing && wallet && (
        <WithdrawDialog wallet={wallet} onClose={() => setWithdrawing(false)} onDone={(n) => { setWallet({ ...wallet, available: wallet.available - n }); setWithdrawing(false); }} />
      )}
    </Box>
  );
}
