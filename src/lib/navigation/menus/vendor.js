import { GlanceRegular, BookRegular, DocumentLandscapeDataRegular, CalendarClockRegular, FormRegular, ShoppingBagRegular, WalletRegular, ShieldCheckmarkRegular, MailRegular, StarRegular, PersonRegular, WrenchSettingsRegular, MegaphoneRegular, CircleSparkleRegular, SettingsRegular } from "@fluentui/react-icons";

export const vendor = [
    { label: "Overview", path: "/dashboard/seller", icon: GlanceRegular, section: "Main" },
    { label: "Services", path: "/dashboard/seller/services", icon: DocumentLandscapeDataRegular, section: "Sell" },
    { label: "Books", path: "/dashboard/seller/books", icon: BookRegular, section: "Sell" },
    { label: "Bookings", path: "/dashboard/seller/bookings", icon: CalendarClockRegular, section: "Sell" },
    { label: "Products", path: "/dashboard/seller/products", icon: FormRegular, section: "Sell" },
    { label: "Orders", path: "/dashboard/seller/orders", icon: ShoppingBagRegular, section: "Sell" },
    { label: "Listings", path: "/dashboard/seller/listings", icon: ShoppingBagRegular, section: "Sell", mock: true },
    { label: "Transactions", path: "/dashboard/seller/wallet", icon: WalletRegular, section: "Money" },
    { label: "Messages", path: "/dashboard/seller/messages", icon: MailRegular, section: "Customers", mock: true },
    { label: "Reviews", path: "/dashboard/seller/reviews", icon: StarRegular, section: "Customers", mock: true },
    { label: "Customers", path: "/dashboard/seller/customers", icon: PersonRegular, section: "Customers", mock: true },
    { label: "Advertising", path: "/dashboard/seller/advertising", icon: MegaphoneRegular, section: "Grow" },
    { label: "Campaign", path: "/dashboard/seller/campaign", icon: WrenchSettingsRegular, section: "Grow", feature: "campaigns" },
    { label: "Promotions", path: "/dashboard/seller/promotions", icon: MegaphoneRegular, section: "Grow", feature: "promotedListings" },
    { label: "AI Assistant", path: "/dashboard/seller/ai", icon: CircleSparkleRegular, section: "Grow", feature: "aiAgents" },
    { label: "Plan & billing", path: "/dashboard/seller/subscription", icon: WalletRegular, section: "Money", feature: "subscriptions" },
    { label: "Verification", path: "/dashboard/seller/verification", icon: ShieldCheckmarkRegular, section: "Account" },
    { label: "Seller Settings", path: "/dashboard/seller/seller-settings", icon: SettingsRegular, section: "Account" },
  ];
