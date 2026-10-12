// @ts-nocheck
import { rules } from "@/config/platform";

export const terms = {
    label: "Terms of Service",
    sections: [
      {
        id: "intro",
        title: "1. Introduction",
        body: "These Terms govern your use of TetyHub, a marketplace connecting buyers, sellers and service professionals across Nigeria. By creating an account, you agree to these Terms in full.",
      },
      {
        id: "definitions",
        title: "2. Definitions",
        body: '"Buyer" refers to anyone purchasing products or booking services. "Seller" refers to anyone listing products or offering services. "Platform" refers to TetyHub\'s website and applications.',
      },
      {
        id: "accounts",
        title: "3. Account Registration",
        body: "You must provide accurate information when creating an account and are responsible for keeping your login credentials secure. You must be at least 18 years old to register.",
      },
      {
        id: "buyer-responsibilities",
        title: "4. Buyer Responsibilities",
        body: "Buyers agree to provide accurate delivery information, pay for orders in full at checkout, and communicate respectfully with sellers regarding any issues.",
      },
      {
        id: "seller-responsibilities",
        title: "5. Seller Responsibilities",
        body: "Sellers agree to accurately describe products and services, fulfill orders within stated timeframes, and comply with all applicable consumer protection laws.",
      },
      {
        id: "fees",
        title: "6. Fees & Payments",
        body: `TetyHub earns from completed bookings only. Providers pay a commission of ${rules.serviceCommission.min}–${rules.serviceCommission.max}% on each completed service (product commission varies by category) and buyers pay a small service fee of about ${rules.buyerServiceFee.default}% at checkout. There are no subscription or listing fees. Funds are paid out ${rules.payoutDelayHours.min}–${rules.payoutDelayHours.max} hours after release to the provider's verified bank account.`,
      },
      {
        id: "prohibited",
        title: "7. Prohibited Conduct",
        body: "Users may not list counterfeit, illegal or restricted items, misrepresent their identity, share phone numbers or emails to move a booking off the platform, or request or accept payment outside TetyHub for a transaction that started here. Doing so can lead to strikes and suspension, and dispute protection does not apply to off-platform payments.",
      },
      {
        id: "returns",
        title: "8. Returns & Refunds",
        body: "Return eligibility varies by seller and product category. See our Refund & Return Policy tab for full details on timeframes and conditions.",
      },
      {
        id: "liability",
        title: "9. Limitation of Liability",
        body: "TetyHub facilitates transactions between buyers and sellers but is not a party to the underlying sale. Our liability for any claim is limited to the amount paid for the relevant order.",
      },
      {
        id: "disputes",
        title: "10. Dispute Resolution",
        body: `Buyers may raise an issue within ${rules.disputeWindowHours} hours of a job being marked complete. TetyHub reviews the in-app chat, photos and timestamps and decides one of three outcomes: full refund, partial refund, or release of payment to the provider. Our decision on platform bookings is final within the platform; legal rights under Nigerian law are not affected.`,
      },
      {
        id: "termination",
        title: "11. Termination",
        body: "TetyHub may suspend or terminate accounts that violate these Terms. Users may close their account at any time, subject to completion of any pending orders.",
      },
      {
        id: "changes",
        title: "12. Changes to These Terms",
        body: "We may update these Terms from time to time. Continued use of the platform after changes take effect constitutes acceptance of the revised Terms.",
      },
      {
        id: "contact-terms",
        title: "13. Contact Us",
        body: "Questions about these Terms can be sent to support@tetyhub.com or through our Contact page.",
      },
    ],
  };
