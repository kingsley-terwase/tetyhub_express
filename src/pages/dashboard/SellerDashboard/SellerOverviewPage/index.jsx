import { Box } from "@mui/material";
import { AdSlot } from "@/components/ads";

import { useVendorOverview } from "@/Hooks/vendor";
import KpiGrid from "./sections/KpiGrid";
import LowStock from "./sections/LowStock";
import Recent from "./sections/Recent";
import RevenueChart from "./sections/RevenueChart";
import Upcoming from "./sections/Upcoming";
import Welcome from "./sections/Welcome";

/**
 * Vendor overview. Data: GET /vendor/dashboard/overview, /revenue-chart, /low-stock and
 * GET /vendor/bookings — see services/vendorApi.js.
 */
export default function SellerOverviewPage() {
  const { data, loading } = useVendorOverview();
  return (
    <Box sx={{ maxWidth: 1360, mx: "auto" }}>
      <Welcome data={data} />
      <AdSlot placement="vendor-dashboard" sx={{ mb: 3 }} />
      <KpiGrid kpis={data?.kpis} loading={loading} />
      <Box sx={{ display: "grid", gap: 2.5, mb: 3, gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.7fr) minmax(0, 1fr)" } }}>
        <RevenueChart series={data?.series} loading={loading} />
        <LowStock items={data?.lowStock} pendingRequests={data?.pendingRequests} loading={loading} />
      </Box>
      <Box sx={{ mb: 3 }}><Upcoming data={data} loading={loading} /></Box>
      <Recent data={data} loading={loading} />
    </Box>
  );
}
