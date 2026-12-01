// @ts-nocheck
import { Box } from "@mui/material";
import { PageHeader } from "@/components/dashboard";
import { OrdersTable } from "@/pages/orders";

export default function OrdersSection({ navigate }) {
  return (
    <Box>
      <PageHeader title="Orders" subtitle="Track, manage and review your past orders." />
      <OrdersTable scope="customer" onOpen={(o) => navigate(`/account/orders/${o.id}`)} />
    </Box>
  );
}
