import { useAuthStore } from "@/store/auth";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getRoleBasePath, isCustomerRole } from "@/lib/roles";

/**
 * Guard for the customer-only Account area. Guests go to /login (and come back after);
 * sellers and admins are sent to their own dashboard — they have no "account" page.
 */
export default function RequireCustomer() {
  // @ts-ignore
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  // @ts-ignore
  const permission = useAuthStore((s) => s.permission);
  const location = useLocation();

  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />;
  if (!isCustomerRole(permission)) return <Navigate to={getRoleBasePath(permission)} replace />;
  return <Outlet />;
}
