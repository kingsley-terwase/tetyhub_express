import { Box } from "@mui/material";
import { Box24Regular, Calendar24Regular, Cart24Regular, LockClosed24Regular, Wallet24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { StatCard } from "@/components/dashboard";
import { formatNaira } from "@/config/platform";
import { useVendorCatalog, useVendorOverview } from "@/Hooks/vendor";
import Welcome from "./sections/Welcome";
import Earnings from "./sections/Earnings";
import ActionQueue from "./sections/ActionQueue";
import Upcoming from "./sections/Upcoming";
import Performance from "./sections/Performance";
import PayoutCard from "./sections/PayoutCard";
import Recent from "./sections/Recent";

/**
 * Vendor overview. Data comes from useVendorOverview() → services/vendorApi.js,
 * which serves src/mocks/vendor.js until the real API is switched on
 * (USE_MOCKS in src/config/platform.js).
 */
export default function SellerOverviewPage() {
  const navigate = useNavigate();
  const { data, loading } = useVendorOverview();
  const catalog = useVendorCatalog();
  const listings = (catalog.products ?? 0) + (catalog.services ?? 0);
  const k = data?.kpis;
  const w = data?.wallet;

  return (
    <Box sx={{ maxWidth: 1360, mx: "auto" }}>
      <Welcome data={data} />

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", xl: "repeat(5, 1fr)" }, gap: 2.5, mb: 3 }}>
        <StatCard loading={loading} label="Available to withdraw" value={w ? formatNaira(w.available) : "—"} hint="Ready for payout" icon={Wallet24Regular} tone="success" onClick={() => navigate("/dashboard/seller/wallet")} />
        <StatCard loading={loading} label="Held in escrow" value={w ? formatNaira(w.pendingEscrow) : "—"} hint="Released after buyers confirm" icon={LockClosed24Regular} tone="accent" onClick={() => navigate("/dashboard/seller/wallet")} />
        <StatCard loading={loading} label="Bookings (30 days)" value={k ? k.bookings30 : "—"} delta={k?.bookingsDeltaPct} hint="vs. previous 30 days" icon={Calendar24Regular} tone="primary" onClick={() => navigate("/dashboard/seller/bookings")} />
        <StatCard loading={catalog.loading} label="Live listings" value={catalog.products === null && catalog.services === null ? "—" : listings} hint={`${catalog.products ?? 0} products · ${catalog.services ?? 0} services`} icon={Cart24Regular} tone="primary" onClick={() => navigate("/dashboard/seller/products")} />
        <StatCard loading={loading} label="Orders to ship" value={k ? k.toFulfil : "—"} hint={k ? `${k.upcoming} upcoming bookings` : ""} icon={Box24Regular} tone="info" onClick={() => navigate("/dashboard/seller/orders")} />
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.7fr) minmax(0, 1fr)" }, gap: 2.5, mb: 3 }}>
        <Earnings data={data} loading={loading} />
        <ActionQueue data={data} loading={loading} />
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.7fr) minmax(0, 1fr)" }, gap: 2.5, mb: 3 }}>
        <Upcoming data={data} loading={loading} />
        <Box sx={{ display: "grid", gap: 2.5, alignContent: "start" }}>
          <PayoutCard data={data} loading={loading} />
          <Performance data={data} loading={loading} />
        </Box>
      </Box>

      <Recent data={data} loading={loading} />
    </Box>
  );
}
