import { CustomerOverviewPage, OrderPage } from "@/pages/dashboard";
import OrderDetail from "@/pages/dashboard/SellerDashboard/OrderPage/OrderDetail";
import { Route } from "react-router-dom";

/** Route definitions (kept out of the main router so each file stays short). */
export function customerRoutes() {
  return (
    <>
      <Route
        path="/dashboard/customer"
        element={<CustomerOverviewPage />}
      />
      <Route path="/dashboard/customer/orders" element={<OrderPage />} />
      <Route
        path="/dashboard/customer/orders/:id"
        element={<OrderDetail />}
      />
    </>
  );
}
