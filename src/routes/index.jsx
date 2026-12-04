import { DashboardLayout } from "@/layouts";

// import { CompanyAccountPage, VendorAccountPage } from "@/pages/settings";
import { useAuthStore } from "@/store/auth";
import { isAdminRole, isVendorRole, isCustomerRole } from "@/lib/roles";
import { focusRoutes, publicRoutes } from "./publicRoutes";
import { authRoutes } from "./authRoutes";
import { sellerRoutes } from "./sellerRoutes";
import { customerRoutes } from "./customerRoutes";
import { adminRoutes } from "./adminRoutes";
import { Routes as BaseRoutes, Route } from "react-router-dom";

import RequireAuth from "@/Utils/RequireAuth";
import NotFoundPage from "@/pages/public/NotFoundPage";

export default function Routes() {
  // Reactive subscription — NOT .getState(). A snapshot read here means this
  // component never re-renders when setAuth() runs during login, so the
  // route tree stays built for "logged out" even after navigate() fires,
  // causing a 404 flash until a manual refresh forces a fresh render.
  // @ts-ignore
  const permission = useAuthStore((s) => s.permission);

  // isAdminRole/isVendorRole/isCustomerRole group the tiered roles
  // (super_admin + admin, vendor + vendor_admin) so both get the same
  // dashboard route tree. Finer-grained access within that tree is handled
  // separately via Admin Permissions, not here.
  const isAdmin = isAdminRole(permission);
  const isVendor = isVendorRole(permission);
  const isCustomer = isCustomerRole(permission);

  return (
    <BaseRoutes>
      {publicRoutes()}
      {focusRoutes()}
      {/*  */}
      {/* <Route element={<AuthLayout />}> */}
      {authRoutes()}
      {/* <Route path="/password/reset" element={<ResetPasswordPage />} /> */}
      {/* </Route> */}

      {/* Pathless guard — wraps every dashboard route without claiming a URL
          of its own. Redirects to /login if not authenticated; otherwise
          renders DashboardLayout + whichever role-specific routes match. */}
      <Route element={<RequireAuth />}>
        <Route element={<DashboardLayout />}>
          {/* <Route path="/design/system" element={<DesignSystemPage />} /> */}

          {isVendor && sellerRoutes()}

          {isCustomer && customerRoutes()}

          {isAdmin && adminRoutes()}
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </BaseRoutes>
  );
}