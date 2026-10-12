import { GlanceRegular, CubeRegular, WrenchSettingsRegular, DocumentLandscapeDataRegular, CalendarClockRegular, WalletRegular, WarningRegular, ShieldCheckmarkRegular, CircleSparkleRegular, ShoppingBagRegular, MailRegular, MegaphoneRegular, StarRegular, SettingsRegular } from "@fluentui/react-icons";

export const sellerRoutes = {
  "/dashboard/seller": {
      label: "Overview",
      icon: GlanceRegular,
    },
  "/dashboard/seller/products": {
      label: "Products",
      icon: CubeRegular,
    },
  "/dashboard/seller/products/add": {
      label: "Add Product",
      icon: CubeRegular,
    },
  "/dashboard/seller/products/:id/edit": {
      label: "Edit Product",
      icon: CubeRegular,
    },
  "/dashboard/seller/campaign": {
      label: "Campaign",
      icon: WrenchSettingsRegular,
    },
  "/dashboard/seller/services": {
      label: "Services",
      icon: DocumentLandscapeDataRegular,
    },
  "/dashboard/seller/bookings": {
      label: "Bookings",
      icon: CalendarClockRegular,
    },
  "/dashboard/seller/wallet": {
      label: "Wallet & Payouts",
      icon: WalletRegular,
    },
  "/dashboard/seller/disputes": {
      label: "Disputes",
      icon: WarningRegular,
    },
  "/dashboard/seller/verification": {
      label: "Verification",
      icon: ShieldCheckmarkRegular,
    },
  "/dashboard/seller/ai": {
      label: "Ai",
      icon: CircleSparkleRegular,
    },
  "/dashboard/seller/orders": {
      label: "Orders",
      icon: ShoppingBagRegular,
    },
  "/dashboard/seller/orders/:id": {
      label: "Orders",
      icon: ShoppingBagRegular,
    },
  "/dashboard/seller/create-order": {
      label: "Create Order",
      icon: ShoppingBagRegular,
    },
  "/dashboard/seller/listings": {
      label: "Listings",
      icon: ShoppingBagRegular,
    },
  "/dashboard/seller/messages": {
      label: "Messages",
      icon: MailRegular,
    },
  "/dashboard/seller/promotions": {
      label: "Promotions",
      icon: MegaphoneRegular,
    },
  "/dashboard/seller/reviews": {
      label: "Reviews",
      icon: StarRegular,
    },
  "/dashboard/seller/seller-settings": {
      label: "Seller Settings",
      icon: SettingsRegular,
    },
};
