import { AdminOverviewPage, AdminRolesPage, AdminSettingsPage, ListingModerationPage, SellerAprovalsPage } from "@/pages/dashboard";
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
import CountriesPage from "@/pages/dashboard/AdminDashboard/CountriesPage";
import { OrderDetailPage, OrdersListPage } from "@/pages/orders";
import { NotificationsPage } from "@/pages/notifications";
import { ProfilePage } from "@/pages/profile";
import AdsAdminPage from "@/pages/dashboard/AdminDashboard/AdsAdminPage";
import CreateHouseCampaignPage from "@/pages/dashboard/AdminDashboard/AdsAdminPage/CreateHouseCampaignPage";
import { gate } from "./gate";
import { Route } from "react-router-dom";

/** Route definitions (kept out of the main router so each file stays short). */
export function adminRoutes() {
  return (
    <>
      <Route path="/dashboard/admin" element={<AdminOverviewPage />} />
      <Route
        path="/dashboard/admin/orders"
        element={<OrdersListPage scope="admin" />}
      />
      <Route
        path="/dashboard/admin/orders/:id"
        element={<OrderDetailPage scope="admin" backPath="/dashboard/admin/orders" />}
      />
      <Route
        path="/dashboard/admin/seller-approvals"
        element={gate(<SellerAprovalsPage />, "Seller approvals")}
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
        element={gate(<ListingModerationPage />, "Listing moderation")}
      />
      <Route
        path="/dashboard/admin/categories"
        element={<CategoriesPage />}
      />
      <Route
        path="/dashboard/admin/seller-directory"
        element={gate(<SellersDirectory />, "Seller directory")}
      />
      <Route
        path="/dashboard/admin/buyer-directory"
        element={gate(<BuyersDirectoryPage />, "Buyer directory")}
      />
      <Route
        path="/dashboard/admin/disputes"
        element={gate(<DisputesResolutionPage />, "Disputes")}
      />
      <Route
        path="/dashboard/admin/payments"
        element={gate(<PaymentsPayoutsPage />, "Payments & payouts")}
      />
      <Route
        path="/dashboard/admin/promotions"
        element={gate(<PromotionsCouponsPage />, "Promotions")}
      />

      <Route
        path="/dashboard/admin/kyc"
        element={gate(<KYCVerificationPage />, "KYC reviews")}
      />
      <Route
        path="/dashboard/admin/activity-log"
        element={<AdminActivityLogPage />}
      />
      <Route
        path="/dashboard/admin/analytics"
        element={gate(<AnalyticsReportsPage />, "Analytics")}
      />
      <Route
        path="/dashboard/admin/content-management"
        element={gate(<ContentManagementPage />, "Content management")}
      />
      <Route
        path="/dashboard/admin/announcements"
        element={gate(<AnnouncementsPage />, "Announcements")}
      />
      <Route
        path="/dashboard/admin/support-tickets"
        element={<SupportTicketsPage />}
      />
      <Route
        path="/dashboard/admin/reviews"
        element={gate(<ReviewsModerationPage />, "Review moderation")}
      />
      <Route path="/dashboard/admin/ads" element={<AdsAdminPage />} />
      <Route path="/dashboard/admin/ads/new" element={<CreateHouseCampaignPage />} />
      <Route path="/dashboard/admin/countries" element={<CountriesPage />} />
      <Route path="/dashboard/admin/profile" element={<ProfilePage />} />
      <Route path="/dashboard/admin/notifications" element={<NotificationsPage />} />
      <Route
        path="/dashboard/admin/settings"
        element={gate(<AdminSettingsPage />, "Settings")}
      />
    </>
  );
}
