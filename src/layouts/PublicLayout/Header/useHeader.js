import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth";
import { getRoleBasePath, isCustomerRole } from "@/lib/roles";
import { useCart } from "@/Hooks/cart";
import { useLogout } from "@/Hooks/auth";

/** Everything the header needs from auth + cart, in one place. */
export function useHeader() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const permission = useAuthStore((s) => s.permission);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { lineItemCount, fetchCart } = useCart();
  const { logout } = useLogout();

  // Load the cart for signed-in users so the badge shows a real number.
  useEffect(() => {
    if (isAuthenticated) fetchCart({ silent: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const displayName =
    user?.firstname || user?.first_name || user?.name?.split(" ")?.[0] || user?.business_name || "Account";

  return {
    navigate,
    isAuthenticated,
    isCustomer: isCustomerRole(permission),
    displayName,
    cartCount: lineItemCount ?? 0,
    goDashboard: () => navigate(getRoleBasePath(permission)),
    logout,
  };
}
