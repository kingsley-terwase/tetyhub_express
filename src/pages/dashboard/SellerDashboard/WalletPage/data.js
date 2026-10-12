import { rules } from "@/config/platform";

export const LEDGER_TONE = {
  held: { label: "In escrow", tone: "accent" },
  pending_payout: { label: "Payout pending", tone: "info" },
  settled: { label: "Settled", tone: "success" },
  review: { label: "In review", tone: "warning" },
};

export const FLOW = [
  { title: "Buyer pays", body: "Money enters escrow via Paystack" },
  { title: "Job confirmed", body: `Or auto-release after ${rules.escrowAutoReleaseHours.default}h` },
  { title: "Funds released", body: `Minus ${rules.serviceCommission.default}% commission` },
  { title: "Payout", body: `${rules.payoutDelayHours.min}–${rules.payoutDelayHours.max}h to your bank` },
];
