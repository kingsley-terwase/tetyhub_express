// @ts-nocheck
import { keyframes } from "@emotion/react";
import { rules, formatNaira } from "@/config/platform";

export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const FAQ_CATEGORIES = [
  {
    key: "bookings",
    label: "Bookings & payments",
    items: [
      {
        q: "How do I book a service?",
        a: `Find a provider on the Services page, choose a fixed-price package, pick a date and time, and send the request. The provider has ${rules.bookingResponseHours} hours to accept. Once they do, you pay and the booking is confirmed.`,
      },
      {
        q: "When is the provider paid?",
        a: `Your payment is held by TetyHub in escrow. It's released after you confirm the job is done, or automatically ${rules.escrowAutoReleaseHours.min}–${rules.escrowAutoReleaseHours.max} hours after the provider marks it complete if you raise no issue. The provider's bank payout follows within ${rules.payoutDelayHours.min}–${rules.payoutDelayHours.max} hours.`,
      },
      {
        q: "What payment methods are accepted?",
        a: "Debit/credit cards, bank transfer and USSD, processed securely by Paystack.",
      },
      {
        q: "Is there a fee for buyers?",
        a: `A small service fee of about ${rules.buyerServiceFee.default}% is shown at checkout before you pay. Bookings are currently capped at ${formatNaira(rules.maxBookingValue)}.`,
      },
      {
        q: "Why can't I see the provider's phone number?",
        a: "Contact details unlock after payment, and every conversation stays in the app. That keeps payment protection, refunds and dispute help available to you.",
      },
    ],
  },
  {
    key: "cancellations",
    label: "Cancellations, refunds & disputes",
    items: [
      {
        q: "Can I cancel a booking?",
        a: `Yes. Cancel free up to ${rules.cancellation.freeUntilHoursBefore} hours before the scheduled time. After that, a ${rules.cancellation.lateFeePercent}% fee goes to the provider and the rest is refunded.`,
      },
      {
        q: "What if the provider doesn't show up?",
        a: "You get a full refund and the provider receives a strike. Report it from your booking page as soon as you can.",
      },
      {
        q: "What if the work is half done or not as described?",
        a: `Raise an issue within ${rules.disputeWindowHours} hours of completion with photos. We review the chat, photos and timestamps, then decide: full refund, partial refund, or release payment to the provider. We aim to resolve within ${rules.targets.disputeResolutionHours} hours.`,
      },
      {
        q: "Do disputes cover payments made outside TetyHub?",
        a: "No. Payment protection and dispute help only cover bookings paid for and discussed on the platform.",
      },
    ],
  },
  {
    key: "providers",
    label: "Providers & trust",
    items: [
      {
        q: "How are providers verified?",
        a: "Every provider is approved by hand: phone OTP, a government ID reviewed by a person, a selfie match, a bank account that matches the ID name, and examples of past work.",
      },
      {
        q: "What does it cost to sell on TetyHub?",
        a: `Nothing upfront — no subscription and no listing fee. We keep ${rules.serviceCommission.min}–${rules.serviceCommission.max}% of each completed service booking.`,
      },
      {
        q: "What happens if a provider breaks the rules?",
        a: `No-shows, off-platform deals and repeated disputes earn strikes. ${rules.strikes.suspendAt} strikes lead to suspension.`,
      },
      {
        q: "Which services and areas are available?",
        a: `Services run across Nigeria — from ${rules.serviceCategories.slice(0, 5).map((c) => c.label.toLowerCase()).join(", ")} and more. Use search to find providers near you.`,
      },
    ],
  },
  {
    key: "account",
    label: "Account & security",
    items: [
      {
        q: "Is my payment information secure?",
        a: "Yes — checkout is encrypted and PCI-compliant, and TetyHub never stores your full card details.",
      },
      {
        q: "How do I update my contact details?",
        a: "Go to your account settings to update your name, email, phone number, and saved addresses.",
      },
      {
        q: "How do I delete my account?",
        a: "Contact support through live chat and our team will guide you through account deletion and data removal.",
      },
    ],
  },
];
