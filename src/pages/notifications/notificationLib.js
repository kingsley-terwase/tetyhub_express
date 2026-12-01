// @ts-nocheck
import { AlertRegular, BoxRegular, CalendarClockRegular, ChatRegular, ShieldCheckmarkRegular, StarRegular, WalletRegular, ArrowUndoRegular } from "@fluentui/react-icons";
import { isAdminRole, isVendorRole } from "@/lib/roles";

/** Icon per notification `type` (unknown types fall back to the bell). */
export const NOTIFICATION_ICONS = {
  support: ChatRegular, permissions: ShieldCheckmarkRegular, order: BoxRegular, orders: BoxRegular, return: ArrowUndoRegular,
  returns: ArrowUndoRegular, booking: CalendarClockRegular, payment: WalletRegular, subscription: WalletRegular, kyc: ShieldCheckmarkRegular, review: StarRegular,
};
export const iconFor = (type) => NOTIFICATION_ICONS[String(type ?? "").toLowerCase()] ?? AlertRegular;

export const NOTIFICATION_TYPES = [
  { id: "", label: "All types" }, { id: "order", label: "Orders" }, { id: "return", label: "Returns" }, { id: "booking", label: "Bookings" },
  { id: "payment", label: "Payments" }, { id: "support", label: "Support" }, { id: "kyc", label: "Verification" }, { id: "permissions", label: "Permissions" },
];

/** Where a notification should take the person (null = nowhere, it's informational). */
export function notificationTarget(n, permission) {
  const m = n.meta ?? {};
  const admin = isAdminRole(permission);
  const vendor = isVendorRole(permission);
  const type = String(n.type ?? "").toLowerCase();
  if (m.order_id && /order/.test(type)) return admin ? `/dashboard/admin/orders/${m.order_id}` : vendor ? `/dashboard/seller/orders/${m.order_id}` : `/account/orders/${m.order_id}`;
  if (m.return_id) return vendor ? "/dashboard/seller/orders" : `/account/returns/${m.return_id}`;
  if (type === "support") return admin ? `/dashboard/admin/support-tickets${m.ticket_id ? `?ticket=${m.ticket_id}` : ""}` : "/support";
  if (type === "kyc") return vendor ? "/dashboard/seller/verification" : null;
  if (type === "subscription") return vendor ? "/dashboard/seller/subscription" : null;
  if (type === "booking") return vendor ? "/dashboard/seller/bookings" : "/account?section=orders";
  return null;
}

/** Notifications page path per role. */
export const notificationsPath = (permission) => (isAdminRole(permission) ? "/dashboard/admin/notifications" : isVendorRole(permission) ? "/dashboard/seller/notifications" : "/account?section=inbox");
