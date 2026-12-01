import { Box } from "@mui/material";
import { Box24Regular, Cart24Regular, Money24Filled, Star24Regular, Wallet24Regular } from "@fluentui/react-icons";
import { StatCard } from "@/components/dashboard";
import { StatSkeleton } from "@/components/skeletons";
import { formatNaira } from "@/config/platform";

const ICONS = [Wallet24Regular, Cart24Regular, Box24Regular, Money24Filled, Star24Regular];
const TONES = ["success", "primary", "info", "accent", "warning"];

/** KPI cards built from whatever numeric fields GET /vendor/dashboard/overview returns. */
export default function KpiGrid({ kpis = [], loading }) {
  if (loading) return <Box sx={{ display: "grid", gap: 2.5, mb: 3, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", xl: "repeat(4, 1fr)" } }}>{[0, 1, 2, 3].map((i) => <StatSkeleton key={i} />)}</Box>;
  if (!kpis.length) return null;
  return (
    <Box sx={{ display: "grid", gap: 2.5, mb: 3, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", xl: "repeat(4, 1fr)" } }}>
      {kpis.map((k, i) => <StatCard key={k.key} label={k.label} value={k.money ? formatNaira(k.value) : k.value.toLocaleString("en-NG")} icon={ICONS[i % ICONS.length]} tone={TONES[i % TONES.length]} />)}
    </Box>
  );
}
