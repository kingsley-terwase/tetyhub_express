import { Box, Typography } from "@mui/material";
import { Money24Filled, Receipt24Regular, Wallet24Regular } from "@fluentui/react-icons";
import { DataTable, EmptyState, PageHeader, Panel, Pill, StatCard, formatWhen } from "@/components/dashboard";
import { TableRowsSkeleton } from "@/components/skeletons";
import { useVendorTransactions } from "@/Hooks/vendor";
import { formatNaira } from "@/config/platform";
import { useColor } from "@/contexts/color";
import { palette } from "@/lib/theme";

const TONE = (s) => (/success|complete|paid|settled|released/.test(s) ? "success" : /fail|declin|refund|revers/.test(s) ? "danger" : "warning");

/** Transactions — GET /vendor/transactions. */
export default function WalletPage() {
  const { fg } = useColor();
  const { data, loading } = useVendorTransactions();
  const rows = data ?? [];
  const received = rows.filter((r) => /success|complete|paid|settled|released/.test(r.status)).reduce((a, r) => a + Math.max(0, r.amount), 0);
  const pending = rows.filter((r) => !/success|complete|paid|settled|released|fail/.test(r.status)).reduce((a, r) => a + Math.max(0, r.amount), 0);
  const cols = [
    { key: "at", label: "Date", render: (r) => <Typography sx={{ fontSize: 13.5, color: fg.secondary, whiteSpace: "nowrap" }}>{r.at ? formatWhen(r.at) : "—"}</Typography> },
    { key: "label", label: "Activity", render: (r) => <Typography sx={{ fontWeight: 500 }}>{r.label}{r.reference && <Box component="span" sx={{ ml: 1, fontSize: 12, color: fg.tertiary }}>{r.reference}</Box>}</Typography> },
    { key: "status", label: "Status", render: (r) => <Pill tone={TONE(r.status)} sx={{ textTransform: "capitalize" }}>{r.status || "pending"}</Pill> },
    { key: "amount", label: "Amount", align: "right", render: (r) => <Typography sx={{ fontWeight: 800, color: r.amount < 0 ? fg.secondary : palette.success }}>{formatNaira(r.amount)}</Typography> },
  ];
  return (
    <Box sx={{ maxWidth: 1180, mx: "auto" }}>
      <PageHeader eyebrow="Money" title="Transactions" subtitle="Every payment, release and refund on your sales." />
      <Box sx={{ display: "grid", gap: 2.5, mb: 3, gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" } }}>
        <StatCard loading={loading} label="Received" value={formatNaira(received)} icon={Wallet24Regular} tone="success" hint="Completed payments" />
        <StatCard loading={loading} label="In progress" value={formatNaira(pending)} icon={Money24Filled} tone="accent" hint="Not yet settled" />
        <StatCard loading={loading} label="Transactions" value={rows.length} icon={Receipt24Regular} tone="primary" hint="Most recent 50" />
      </Box>
      <Panel title="Activity" padded={false}>
        {loading ? <Box component="table" sx={{ width: "100%" }}><tbody><TableRowsSkeleton rows={6} cols={4} /></tbody></Box> : <DataTable columns={cols} rows={rows} empty={<EmptyState icon={Receipt24Regular} title="No transactions yet" body="Payments from your sales will appear here." />} />}
      </Panel>
    </Box>
  );
}
