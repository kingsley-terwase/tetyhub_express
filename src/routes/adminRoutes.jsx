import { AdminOrdersPage, AdminOverviewPage, AdminRolesPage, AdminSettingsPage, ListingModerationPage, SellerAprovalsPage } from "@/pages/dashboard";
import AdminsPage from "@/pages/dashboard/AdminDashboard/Admin";
import AdminActivityLogPage from "@/pages/dashboard/AdminDashboard/AdminActivityLogPage";
import AdminPermissionsPage from "@/pages/dashboard/AdminDashboard/AdminPermissions";
import AnalyticsReportsPage from "@/pages/dashboard/AdminDashboard/AnalyticsReportsPage";
import AnnouncementsPage from "@/pages/dashboard/AdminDashboard/AnnouncementsPage";
import BuyersDirectoryPage from "@/pages/dashboard/AdminDashboard/BuyersDirectoryPage";
import CategoriesPage from "@/pages/dashboard/AdminDashboard/CategoriesPage";
import ChildCategoriesPage from "@/pages/dashboard/AdminDashboard/ChildCategories";
import ContentManagementPage from "@/pages/dashboard/AdminDashboard/ContentManagementPage";
import CurrenciesPage from "@/pages/dashboard/AdminDashboard/CurrencyPage";
import DisputesResolutionPage from "@/pages/dashboard/AdminDashboard/DisputesResolutionPage";
import KYCVerificationPage from "@/pages/dashboard/AdminDashboard/KYCVerificationPage";
import PaymentsPayoutsPage from "@/pages/dashboard/AdminDashboard/PaymentsPayoutsPage";
import PromotionsCouponsPage from "@/pages/dashboard/AdminDashboard/PromotionsCouponsPage";
import ReviewsModerationPage from "@/pages/dashboard/AdminDashboard/ReviewsModerationPage";
import SellersDirectory from "@/pages/dashboard/AdminDashboard/SellersDirectory";
import SubcategoriesPage from "@/pages/dashboard/AdminDashboard/SubCategoriesPage";
import SupportTicketsPage from "@/pages/dashboard/AdminDashboard/SupportTicketsPage";
import OrderDetail from "@/pages/dashboard/SellerDashboard/OrderPage/OrderDetail";
import { Route } from "react-router-dom";

/** Route definitions (kept out of the main router so each file stays short). */
export function adminRoutes() {
  return (
    <>
      <Route path="/dashboard/admin" element={<AdminOverviewPage />} />
      <Route
        path="/dashboard/admin/orders"
        element={<AdminOrdersPage />}
      />
      <Route
        path="/dashboard/admin/orders/:id"
        element={<OrderDetail />}
      />
      <Route
        path="/dashboard/admin/seller-approvals"
        element={<SellerAprovalsPage />}
      />
      <Route
        path="/dashboard/admin/admin-roles"
        element={<AdminRolesPage />}
      />
       <Route
        path="/dashboard/admin/currency"
        element={<CurrenciesPage />}
      />
      <Route path="/dashboard/admin/sub_categories" element={<SubcategoriesPage />} />
      <Route path="/dashboard/admin/child_categories" element={<ChildCategoriesPage />} />
      <Route
        path="/dashboard/admin/admin-permissions"
        element={<AdminPermissionsPage />}
      />
      <Route path="/dashboard/admin/admins" element={<AdminsPage />} />
      <Route path="/dashboard/admin/admins/:adminId/permissions" element={<AdminPermissionsPage />} />
      <Route
        path="/dashboard/admin/listing-moderation"
        element={<ListingModerationPage />}
      />
      <Route
        path="/dashboard/admin/categories"
        element={<CategoriesPage />}
      />
      <Route
        path="/dashboard/admin/seller-directory"
        element={<SellersDirectory />}
      />
      <Route
        path="/dashboard/admin/buyer-directory"
        element={<BuyersDirectoryPage />}
      />
      <Route
        path="/dashboard/admin/disputes"
        element={<DisputesResolutionPage />}
      />
      <Route
        path="/dashboard/admin/payments"
        element={<PaymentsPayoutsPage />}
      />
      <Route
        path="/dashboard/admin/promotions"
        element={<PromotionsCouponsPage />}
      />

      <Route
        path="/dashboard/admin/kyc"
        element={<KYCVerificationPage />}
      />
      <Route
        path="/dashboard/admin/activity-log"
        element={<AdminActivityLogPage />}
      />
      <Route
        path="/dashboard/admin/analytics"
        element={<AnalyticsReportsPage />}
      />
      <Route
        path="/dashboard/admin/content-management"
        element={<ContentManagementPage />}
      />
      <Route
        path="/dashboard/admin/announcements"
        element={<AnnouncementsPage />}
      />
      <Route
        path="/dashboard/admin/support-tickets"
        element={<SupportTicketsPage />}
      />
      <Route
        path="/dashboard/admin/reviews"
        element={<ReviewsModerationPage />}
      />
      <Route
        path="/dashboard/admin/settings"
        element={<AdminSettingsPage />}
      />
    </>
  );
}
