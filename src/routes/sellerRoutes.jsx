import { AddProductsPage, AiPage, BookingsPage, CampaignPage, CreateOrderPage, CustomerPage, DisputesPage, EditOrderPage, EditProductsPage, ListingsPage, MessagesPage, OrderPage, ProductsPage, PromotionsPage, ReviewsPage, SellerOverviewPage, SellerSettingsPage, VerificationPage, WalletPage } from "@/pages/dashboard";
import OrderDetail from "@/pages/dashboard/SellerDashboard/OrderPage/OrderDetail";
import DashboardServicePage from "@/pages/dashboard/SellerDashboard/ServicePage";
import { Route } from "react-router-dom";

/** Route definitions (kept out of the main router so each file stays short). */
export function sellerRoutes() {
  return (
    <>
      <Route path="/dashboard/seller" element={<SellerOverviewPage />} />
      <Route
        path="/dashboard/seller/products"
        element={<ProductsPage />}
      />
      <Route
        path="/dashboard/seller/products/add"
        element={<AddProductsPage />}
      />
      <Route
        path="/dashboard/seller/products/:id/edit"
        element={<EditProductsPage />}
      />
      <Route
        path="/dashboard/seller/campaign"
        element={<CampaignPage />}
      />
      <Route
        path="/dashboard/seller/services"
        element={<DashboardServicePage />}
      />
      <Route path="/dashboard/seller/bookings" element={<BookingsPage />} />
      <Route path="/dashboard/seller/wallet" element={<WalletPage />} />
      <Route path="/dashboard/seller/disputes" element={<DisputesPage />} />
      <Route path="/dashboard/seller/verification" element={<VerificationPage />} />
      <Route path="/dashboard/seller/ai" element={<AiPage />} />
      <Route path="/dashboard/seller/orders" element={<OrderPage />} />
      <Route
        path="/dashboard/seller/orders/:id"
        element={<OrderDetail />}
      />
      <Route
        path="/dashboard/seller/create-order"
        element={<CreateOrderPage />}
      />
      <Route
        path="/dashboard/seller/edit-order"
        element={<EditOrderPage />}
      />
      <Route
        path="/dashboard/seller/customers"
        element={<CustomerPage />}
      />
      <Route
        path="/dashboard/seller/listings"
        element={<ListingsPage />}
      />
      <Route
        path="/dashboard/seller/messages"
        element={<MessagesPage />}
      />
      <Route
        path="/dashboard/seller/promotions"
        element={<PromotionsPage />}
      />
      <Route path="/dashboard/seller/reviews" element={<ReviewsPage />} />
      <Route
        path="/dashboard/seller/seller-settings"
        element={<SellerSettingsPage />}
      />
    </>
  );
}
