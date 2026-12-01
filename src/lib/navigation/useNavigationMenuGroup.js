import { useAuthStore } from "@/store/auth";
import { isAdminRole, isVendorRole, isCustomerRole } from "@/lib/roles";
import { features, USE_MOCKS } from "@/config/platform";
import { PersonRegular } from "@fluentui/react-icons";
import { MENUS } from "./MENUS";

export function useNavigationMenu() {
  // @ts-ignore
  const { permission } = useAuthStore.getState();

  if (isAdminRole(permission)) return visibleItems(MENUS.admin);
  if (isVendorRole(permission)) return visibleItems(MENUS.vendor);
  if (isCustomerRole(permission)) return visibleItems(MENUS.customer);
  return [];
}

/** Drops items whose feature switch (platform.js → features) is off, and sample-only modules (`mock`) in production. */
export function visibleItems(items) {
  // @ts-ignore
  return items.filter((item) => (!item.feature || features[item.feature]) && (!item.mock || USE_MOCKS));
}

const SETTINGS_PATHS = { admin: "/dashboard/admin/profile", vendor: "/dashboard/seller/seller-settings", customer: "/account?section=profile" };

export function useSettingsMenu() {
  // @ts-ignore
  const { permission } = useAuthStore.getState();
  const path = isAdminRole(permission) ? SETTINGS_PATHS.admin : isVendorRole(permission) ? SETTINGS_PATHS.vendor : isCustomerRole(permission) ? SETTINGS_PATHS.customer : null;
  return path ? [{ label: "Account", path, icon: PersonRegular }] : [];
}
