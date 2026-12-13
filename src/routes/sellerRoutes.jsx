import { AddProductsPage, AiPage, BookingsPage, CampaignPage, CustomerPage, EditProductsPage, ListingsPage, MessagesPage, ProductsPage, PromotionsPage, ReviewsPage, SellerOverviewPage, SellerSettingsPage, SubscriptionPage, VerificationPage, WalletPage } from "@/pages/dashboard";
import SellerBooksPage from "@/pages/dashboard/SellerDashboard/BooksPage";
import BookFormPage from "@/pages/dashboard/SellerDashboard/BookFormPage";
import DashboardServicePage from "@/pages/dashboard/SellerDashboard/ServicePage";
import { OrderDetailPage, OrdersListPage } from "@/pages/orders";
import { NotificationsPage } from "@/pages/notifications";
import { ProfilePage } from "@/pages/profile";
import AdvertisingPage from "@/pages/dashboard/SellerDashboard/AdvertisingPage";
import CreateCampaignPage from "@/pages/dashboard/SellerDashboard/AdvertisingPage/CreateCampaignPage";
import { Route } from "react-router-dom";
import { gate } from "./gate";

/** Route definitions (kept out of the main router so each file stays short). */
export function sellerRoutes() {
  const orders = "/dashboard/seller/orders";
  return (
    <>
      <Route path="/dashboard/seller" element={<SellerOverviewPage />} />
      <Route path="/dashboard/seller/products" element={<ProductsPage />} />
      <Route path="/dashboard/seller/products/add" element={<AddProductsPage />} />
      <Route path="/dashboard/seller/products/:id/edit" element={<EditProductsPage />} />
      <Route path="/dashboard/seller/services" element={<DashboardServicePage />} />
      <Route path="/dashboard/seller/books" element={<SellerBooksPage />} />
      <Route path="/dashboard/seller/books/new" element={<BookFormPage />} />
      <Route path="/dashboard/seller/books/:id/edit" element={<BookFormPage />} />
      <Route path="/dashboard/seller/bookings" element={<BookingsPage />} />
      <Route path="/dashboard/seller/wallet" element={<WalletPage />} />
      <Route path={orders} element={<OrdersListPage scope="vendor" />} />
      <Route path={`${orders}/:id`} element={<OrderDetailPage scope="vendor" backPath={orders} />} />
      {/* Ads run on demo data until the API is live (Hooks/ads.js) */}
      <Route path="/dashboard/seller/advertising" element={<AdvertisingPage />} />
      <Route path="/dashboard/seller/advertising/new" element={<CreateCampaignPage />} />
      <Route path="/dashboard/seller/advertising/:id/edit" element={<CreateCampaignPage />} />
      <Route path="/dashboard/seller/verification" element={<VerificationPage />} />
      <Route path="/dashboard/seller/subscription" element={<SubscriptionPage />} />
      <Route path="/dashboard/seller/seller-settings" element={<SellerSettingsPage />} />
      <Route path="/dashboard/seller/profile" element={<ProfilePage />} />
      <Route path="/dashboard/seller/notifications" element={<NotificationsPage />} />
      {/* No endpoints yet → "coming soon" in production */}
      <Route path="/dashboard/seller/listings" element={gate(<ListingsPage />, "Listings")} />
      <Route path="/dashboard/seller/messages" element={gate(<MessagesPage />, "Messages")} />
      <Route path="/dashboard/seller/reviews" element={gate(<ReviewsPage />, "Reviews")} />
      <Route path="/dashboard/seller/customers" element={gate(<CustomerPage />, "Customers")} />
      <Route path="/dashboard/seller/campaign" element={gate(<CampaignPage />, "Campaigns")} />
      <Route path="/dashboard/seller/promotions" element={gate(<PromotionsPage />, "Promotions")} />
      <Route path="/dashboard/seller/ai" element={gate(<AiPage />, "AI Assistant")} />
    </>
  );
}
