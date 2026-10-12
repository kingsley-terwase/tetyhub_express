import { useAuthStore } from "@/store/auth";
import { isAdminRole, isVendorRole, isCustomerRole } from "@/lib/roles";
import { features } from "@/config/platform";
import { PersonRegular } from "@fluentui/react-icons";
import { MENUS } from "./MENUS";

export function useNavigationMenu() {
  // @ts-ignore
  const { permission } = useAuthStore.getState();

  if (isAdminRole(permission)) return MENUS.admin;
  if (isVendorRole(permission)) return visibleItems(MENUS.vendor);
  if (isCustomerRole(permission)) return MENUS.customer;
  return [];
}

/** Drops items whose feature switch (platform.js → features) is off. */
export function visibleItems(items) {
  // @ts-ignore
  return items.filter((item) => !item.feature || features[item.feature]);
}

export const SETTINGS_MENU = [
  { label: "Account", path: "/settings/account", icon: PersonRegular },
];

export function useSettingsMenu() {
  // @ts-ignore
  const { permission } = useAuthStore.getState();

  // Same "Account" item for every tier today; kept as a lookup (rather than
  // returning SETTINGS_MENU unconditionally) so a role-specific settings
  // item can be added per tier later without changing callers.
  if (isAdminRole(permission)) return SETTINGS_MENU;
  if (isVendorRole(permission)) return SETTINGS_MENU;
  if (isCustomerRole(permission)) return SETTINGS_MENU;
  return [];
}
