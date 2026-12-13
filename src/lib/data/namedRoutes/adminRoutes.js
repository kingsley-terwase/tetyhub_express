import { GlanceRegular, PersonStarRegular, CubeRegular, CurrencyDollarRupeeRegular, MegaphoneRegular, DocumentLandscapeDataRegular, ChatRegular, StarRegular, ShoppingBagRegular } from "@fluentui/react-icons";

export const adminRoutes = {
  "/dashboard/admin/ads": { label: "Ads & Campaigns", icon: MegaphoneRegular },
  "/dashboard/admin/ads/new": { label: "New house campaign", icon: MegaphoneRegular },
  "/dashboard/admin": {
      label: "Overview",
      icon: GlanceRegular,
    },
  "/dashboard/admin/seller-approvals": {
      label: "Seller Approvals",
      icon: PersonStarRegular,
    },
  "/dashboard/admin/admin-roles": {
      label: "Admin Roles",
      icon: PersonStarRegular,
    },
  "/dashboard/admin/categories": {
      label: "Categories",
      icon: CubeRegular,
    },
  "/dashboard/admin/sub_categories": {
      label: "Subcategories",
      icon: CubeRegular,
    },
  "/dashboard/admin/child_categories": {
      label: "Child Categories",
      icon: CubeRegular,
    },
  "/dashboard/admin/admin-permissions": {
      label: "Admin Permissions",
      icon: PersonStarRegular,
    },
  "/dashboard/admin/seller-directory": {
      label: "Seller Directories",
      icon: PersonStarRegular,
    },
  "/dashboard/admin/currency": {
      label: "Currency",
      icon: CurrencyDollarRupeeRegular,
    },
  "/dashboard/admin/buyer-directory": {
      label: "Buyer Directories",
      icon: PersonStarRegular,
    },
  "/dashboard/admin/payments": {
      label: "Payments",
      icon: PersonStarRegular,
    },
  "/dashboard/admin/promotions": {
      label: "Promotions",
      icon: MegaphoneRegular,
    },
  "/dashboard/admin/services": {
      label: "Services",
      icon: DocumentLandscapeDataRegular,
    },
  "/dashboard/admin/kyc": {
      label: "Kyc",
      icon: MegaphoneRegular,
    },
  "/dashboard/admin/activity-log": {
      label: "Activity Log",
      icon: DocumentLandscapeDataRegular,
    },
  "/dashboard/admin/analytics": {
      label: "Analytics",
      icon: DocumentLandscapeDataRegular,
    },
  "/dashboard/admin/announcements": {
      label: "Announcements",
      icon: MegaphoneRegular,
    },
  "/dashboard/admin/support-tickets": {
      label: "Support Tickets",
      icon: ChatRegular,
    },
  "/dashboard/admin/content-management": {
      label: "Content Management",
      icon: DocumentLandscapeDataRegular,
    },
  "/dashboard/admin/disputes": {
      label: "Disputes",
      icon: PersonStarRegular,
    },
  "/dashboard/admin/reviews": {
      label: "Reviews",
      icon: StarRegular,
    },
  "/dashboard/admin/listing-moderation": {
      label: "Listing Moderation",
      icon: DocumentLandscapeDataRegular,
    },
  "/dashboard/admin/orders": {
      label: "Orders",
      icon: ShoppingBagRegular,
    },
  "/dashboard/admin/orders/:id": {
      label: "Orders",
      icon: ShoppingBagRegular,
    },
};
