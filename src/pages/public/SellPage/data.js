import { Checkmark24Filled, Clock24Regular, Money24Filled, ShieldCheckmark24Regular } from "@fluentui/react-icons";
import { formatNaira, rules, verificationSteps } from "@/config/platform";

export const FACTS = [
  { icon: Money24Filled, value: "₦0", label: "To join or list" },
  { icon: Checkmark24Filled, value: `${rules.serviceCommission.min}–${rules.serviceCommission.max}%`, label: "Only on completed jobs" },
  { icon: Clock24Regular, value: `${rules.payoutDelayHours.min}–${rules.payoutDelayHours.max}h`, label: "Payout after release" },
  { icon: ShieldCheckmark24Regular, value: "Escrow", label: "Buyers pay up front" },
];

export const PERKS = [
  `No subscription or listing fee — we take ${rules.serviceCommission.min}–${rules.serviceCommission.max}% only when a job completes`,
  "Reach buyers across Nigeria with verified-seller trust badges",
  `Payouts land ${rules.payoutDelayHours.min}–${rules.payoutDelayHours.max} hours after release in your verified bank account`,
  "Sell products, offer services — or both from one dashboard",
];

export const STEPS = verificationSteps.map((s) => ({ title: s.title, body: s.detail }));

export const RULES = [
  { title: "Clear prices, clear inclusions", body: "Each product and service package says what is included, what is not and what the buyer provides." },
  { title: `Service bookings up to ${formatNaira(rules.maxBookingValue)}`, body: "A cap while we grow keeps disputes small and payouts fast." },
  { title: `Reply within ${rules.bookingResponseHours} hours`, body: "Accept or decline requests quickly. Fast responders rank higher." },
  { title: "Keep it on TetyHub", body: `Contact details unlock after payment. ${rules.strikes.suspendAt} strikes lead to suspension.` },
];

export const SELL_FAQ = [
  { q: "What does it cost to sell?", a: `Nothing upfront. We keep ${rules.serviceCommission.min}–${rules.serviceCommission.max}% of each completed service booking; product commission varies by category.` },
  { q: "How long does approval take?", a: "A team member reviews every application by hand, usually within a few days." },
  { q: "When do I get paid?", a: `After the buyer confirms (or ${rules.escrowAutoReleaseHours.default}h auto-release), funds reach your bank in ${rules.payoutDelayHours.min}–${rules.payoutDelayHours.max} hours.` },
];
