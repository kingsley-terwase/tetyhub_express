import { Calendar24Regular, CheckmarkCircle24Regular, DocumentText24Regular, Money24Filled, PersonAdd24Regular, Search24Regular, Wallet24Regular } from "@fluentui/react-icons";
import { formatNaira, rules } from "@/config/platform";

export const FLOWS = {
  buyers: [
    { icon: Search24Regular, title: "Find what you need", body: "Browse products from verified sellers or fixed-price services from verified pros." },
    { icon: Calendar24Regular, title: "Order or book", body: `Add to cart, or request a booking — providers reply within ${rules.bookingResponseHours} hours or you're refunded.` },
    { icon: Wallet24Regular, title: "Pay safely", body: "Pay with card, transfer or USSD via Paystack. TetyHub holds your money until the job is done." },
    { icon: CheckmarkCircle24Regular, title: "Confirm & release", body: `Happy? Release payment. Problem? You have ${rules.disputeWindowHours} hours to open a dispute.` },
  ],
  sellers: [
    { icon: PersonAdd24Regular, title: "Apply & get verified", body: "Phone OTP, ID checked by a person, selfie match and a matching bank account." },
    { icon: DocumentText24Regular, title: "List products & packages", body: `Clear prices, clear inclusions. Service bookings up to ${formatNaira(rules.maxBookingValue)}.` },
    { icon: Calendar24Regular, title: "Fulfil & add proof", body: "Accept quickly, ship or do the job, and upload proof of completion." },
    { icon: Money24Filled, title: "Get paid", body: `Funds reach your bank ${rules.payoutDelayHours.min}–${rules.payoutDelayHours.max}h after release. We keep ${rules.serviceCommission.min}–${rules.serviceCommission.max}% — nothing else.` },
  ],
};
