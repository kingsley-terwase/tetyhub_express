import { useNavigationMenu } from "@/lib/navigation";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth";
import { useLogout } from "@/Hooks/auth";
import { useState } from "react";
import AppLoader from "@/Utils/AppLoader";

import VerifiedX from "./VerifiedX";

export default function Sidebar() {
  const menu = useNavigationMenu();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  // @ts-ignore
  const user = useAuthStore((s) => s.user);
  const { loading: logoutLoading, logout } = useLogout();
  const [selected, setSelected] = useState(/** @type {number | null} */ (null));

  const displayName =
    user?.business_name || user?.store_name || user?.name || [user?.first_name, user?.last_name].filter(Boolean).join(" ") || "Your store";

  /** @param {import("@/types/global.d").NavItem} item @param {number} index */
  function handleNavigation(item, index) {
    if (item?.sub && item?.sub?.length > 0) {
      setSelected((cur) => (cur === index ? null : index));
      return;
    }
    if (item?.path) navigate(item.path);
  }

  const isActive = (/** @type {import("@/types/global.d").NavItem} */ item) =>
    item.path === pathname ||
    // nested routes (e.g. /services/new) keep their parent highlighted
    (item.path !== "/dashboard/seller" && item.path !== "/dashboard/admin" && item.path !== "/dashboard/customer" && pathname.startsWith(`${item.path}/`)) ||
    item?.sub?.some((s) => s.path === pathname) ||
    false;

  return (
    <>
      {logoutLoading && <AppLoader show={logoutLoading} tagline="Logging out…" progress={undefined} onHidden={undefined} />}

      <VerifiedX displayName={displayName} handleNavigation={handleNavigation} isActive={isActive} logout={logout} menu={menu} navigate={navigate} pathname={pathname} selected={selected} />
    </>
  );
}
