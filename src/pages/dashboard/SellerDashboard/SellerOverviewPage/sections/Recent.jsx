import { useNavigate } from "react-router-dom";
import { Typography } from "@mui/material";
import { ActionButton, DataTable, Panel, PanelSkeleton, Pill } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { BOOKING_STATUS } from "@/lib/vendorStatus";

export default function Recent({ data, loading }) {
  const navigate = useNavigate();
  const { fg } = useColor();
  if (loading) return <PanelSkeleton height={300} />;

  const columns = [
    { key: "ref", label: "Booking", render: (r) => <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{r.ref}</Typography> },
    { key: "customer", label: "Customer" },
    { key: "service", label: "Service", render: (r) => <Typography sx={{ fontSize: 14, color: fg.secondary }}>{r.service}</Typography> },
    { key: "status", label: "Status", render: (r) => <Pill tone={BOOKING_STATUS[r.status].tone}>{BOOKING_STATUS[r.status].label}</Pill> },
    { key: "price", label: "Price", align: "right", render: (r) => formatNaira(r.price) },
    { key: "providerPayout", label: "You earn", align: "right", render: (r) => <strong>{formatNaira(r.providerPayout)}</strong> },
  ];

  return (
    <Panel title="Recent bookings" padded={false} action={<ActionButton size="sm" variant="ghost" onClick={() => navigate("/dashboard/seller/bookings")}>See all</ActionButton>}>
      <DataTable columns={columns} rows={data?.recentActivity ?? []} onRowClick={() => navigate("/dashboard/seller/bookings")} />
    </Panel>
  );
}
