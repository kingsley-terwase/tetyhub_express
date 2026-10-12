import { GlanceRegular, DocumentLandscapeDataRegular, CalendarClockRegular, FormRegular, ShoppingBagRegular, WalletRegular, MailRegular, StarRegular, PersonRegular, WarningRegular, WrenchSettingsRegular, MegaphoneRegular, CircleSparkleRegular, ShieldCheckmarkRegular, SettingsRegular } from "@fluentui/react-icons";

export const vendor = [
    { label: "Overview", path: "/dashboard/seller", icon: GlanceRegular, section: "Main" },
    { label: "Services", path: "/dashboard/seller/services", icon: DocumentLandscapeDataRegular, section: "Sell" },
    { label: "Bookings", path: "/dashboard/seller/bookings", icon: CalendarClockRegular, section: "Sell" },
    { label: "Products", path: "/dashboard/seller/products", icon: FormRegular, section: "Sell" },
    { label: "Orders", path: "/dashboard/seller/orders", icon: ShoppingBagRegular, section: "Sell" },
    { label: "Listings", path: "/dashboard/seller/listings", icon: ShoppingBagRegular, section: "Sell" },
    { label: "Wallet & Payouts", path: "/dashboard/seller/wallet", icon: WalletRegular, section: "Money" },
    { label: "Messages", path: "/dashboard/seller/messages", icon: MailRegular, section: "Customers" },
    { label: "Reviews", path: "/dashboard/seller/reviews", icon: StarRegular, section: "Customers" },
    { label: "Customers", path: "/dashboard/seller/customers", icon: PersonRegular, section: "Customers" },
    { label: "Disputes", path: "/dashboard/seller/disputes", icon: WarningRegular, section: "Customers" },
    { label: "Campaign", path: "/dashboard/seller/campaign", icon: WrenchSettingsRegular, section: "Grow", feature: "campaigns" },
    { label: "Promotions", path: "/dashboard/seller/promotions", icon: MegaphoneRegular, section: "Grow", feature: "promotedListings" },
    { label: "AI Assistant", path: "/dashboard/seller/ai", icon: CircleSparkleRegular, section: "Grow", feature: "aiAgents" },
    { label: "Verification", path: "/dashboard/seller/verification", icon: ShieldCheckmarkRegular, section: "Account" },
    { label: "Seller Settings", path: "/dashboard/seller/seller-settings", icon: SettingsRegular, section: "Account" },
  ];
