// @ts-nocheck
import { rules, formatNaira } from "@/config/platform";

export const refunds = {
    label: "Refunds, Cancellations & Disputes",
    sections: [
      {
        id: "escrow",
        title: "1. How payment protection works",
        body: `When you book, your payment is held by TetyHub. It is released to the provider after you confirm the job is done, or automatically ${rules.escrowAutoReleaseHours.min}–${rules.escrowAutoReleaseHours.max} hours after the provider marks it complete if you raise no issue. Bookings are capped at ${formatNaira(rules.maxBookingValue)} while we launch.`,
      },
      {
        id: "cancel",
        title: "2. Cancelling a booking",
        body: `You can cancel free of charge up to ${rules.cancellation.freeUntilHoursBefore} hours before the scheduled time. Inside that window a ${rules.cancellation.lateFeePercent}% fee is paid to the provider for their lost time and the rest is refunded. Providers have ${rules.bookingResponseHours} hours to accept a request; if they decline or do not respond, you are refunded in full.`,
      },
      {
        id: "noshow",
        title: "3. Provider no-shows",
        body: `${rules.cancellation.providerNoShowPenalty}. Please report a no-show from your booking page as soon as you can.`,
      },
      {
        id: "incomplete",
        title: "4. Incomplete or unsatisfactory work",
        body: `Raise an issue within ${rules.disputeWindowHours} hours of completion. Describe the problem and attach photos. The provider can respond with their side and proof of completion. We then choose: full refund, partial refund (we refund part and release the rest), or release payment to the provider.`,
      },
      {
        id: "resolution",
        title: "5. How quickly we resolve disputes",
        body: `We aim to resolve disputes within ${rules.targets.disputeResolutionHours} hours of receiving both sides. Refunds go back to your original Paystack payment method.`,
      },
      {
        id: "products",
        title: "6. Product orders",
        body: "Physical products can be returned within 7 days of delivery if unused and in original packaging. Perishable goods and custom orders are generally non-returnable unless defective. Start a return from your Orders page; the seller has 48 hours to respond before it escalates to support.",
      },
      {
        id: "offplatform",
        title: "7. Staying on the platform",
        body: "Refunds and dispute help only apply to bookings paid for and discussed inside TetyHub. Contact details are shared only after payment, and sharing them earlier to move the deal elsewhere can lead to account strikes.",
      },
      {
        id: "contact-refunds",
        title: "8. Contact us",
        body: "Questions about a specific booking can be sent to support@tetyhub.com with your booking reference.",
      },
    ],
  };
