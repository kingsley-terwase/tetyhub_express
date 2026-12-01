import { Navigate, Route } from "react-router-dom";
import { ProfilePage } from "@/pages/profile";
import { NotificationsPage } from "@/pages/notifications";

/**
 * Customers live in the public Account area (/account); the old dashboard URLs forward there so
 * bookmarks and email links keep working.
 */
export function customerRoutes() {
  return (
    <>
      <Route path="/dashboard/customer" element={<Navigate to="/account" replace />} />
      <Route path="/dashboard/customer/orders" element={<Navigate to="/account?section=orders" replace />} />
      <Route path="/dashboard/customer/profile" element={<ProfilePage />} />
      <Route path="/dashboard/customer/notifications" element={<NotificationsPage />} />
    </>
  );
}
