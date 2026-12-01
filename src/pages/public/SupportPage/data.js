import { Box24Regular, Calendar24Regular, Money24Filled, Person24Regular } from "@fluentui/react-icons";
import { rules } from "@/config/platform";

export const TOPICS = [
  { icon: Box24Regular, title: "Orders & delivery", body: "Track an order, change an address or report a missing item.", category: "order", to: "/track-order" },
  { icon: Calendar24Regular, title: "Bookings", body: `Providers reply within ${rules.bookingResponseHours} hours. Reschedule, cancel or report a no-show.`, category: "booking", to: "/account" },
  { icon: Money24Filled, title: "Payments & refunds", body: `Payments are held until you confirm. Dispute within ${rules.disputeWindowHours} hours of completion.`, category: "payment", to: "/policies" },
  { icon: Person24Regular, title: "Account & selling", body: "Sign-in help, seller verification, payouts and listing questions.", category: "account", to: "/faq" },
];

export const CATEGORIES = [
  { id: "order", label: "Order" }, { id: "booking", label: "Booking" }, { id: "payment", label: "Payment" },
  { id: "account", label: "Account" }, { id: "seller", label: "Selling" }, { id: "other", label: "Other" },
];
export const PRIORITIES = ["low", "medium", "high"];
export const STATUS_TONE = { open: "warning", pending: "warning", in_progress: "info", answered: "info", resolved: "success", closed: "neutral" };
