import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/dashboard";
import OrdersTable from "./OrdersTable";

const COPY = {
  customer: { eyebrow: "My account", title: "My orders", subtitle: "Track deliveries, request returns and leave reviews.", detail: (id) => `/dashboard/customer/orders/${id}` },
  vendor: { eyebrow: "Sell", title: "Orders", subtitle: "Orders placed for your products. Open one to see what to ship and where.", detail: (id) => `/dashboard/seller/orders/${id}` },
  admin: { eyebrow: "Marketplace", title: "Orders", subtitle: "Every order on TetyHub — filter by status to find what needs attention.", detail: (id) => `/dashboard/admin/orders/${id}` },
};

/** Dashboard wrapper: <OrdersListPage scope="customer" | "vendor" | "admin" /> */
export default function OrdersListPage({ scope = "customer" }) {
  const navigate = useNavigate();
  const c = COPY[scope];
  return (
    <Box sx={{ maxWidth: 1180, mx: "auto" }}>
      <PageHeader eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
      <OrdersTable scope={scope} onOpen={(o) => navigate(c.detail(o.id))} />
    </Box>
  );
}
