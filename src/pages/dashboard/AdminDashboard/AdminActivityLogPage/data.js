// @ts-nocheck
import { CheckmarkCircle24Filled, DismissCircle24Filled, ArrowUndo24Filled, PersonProhibited24Filled, Wallet24Filled } from "@fluentui/react-icons";
import { palette } from "@/lib/theme";

export const LOG = [
  {
    id: "lg1",
    admin: "Ada Okafor",
    action: "Approved seller application",
    target: "Naija Cleaners",
    type: "approve",
    time: "12m ago",
  },
  {
    id: "lg2",
    admin: "Yusuf Danladi",
    action: "Rejected listing",
    target: "\u201cUsed generator, no receipt\u201d",
    type: "reject",
    time: "48m ago",
  },
  {
    id: "lg3",
    admin: "Ada Okafor",
    action: "Refunded order",
    target: "TH-402877 · ₦12,000",
    type: "refund",
    time: "1h ago",
  },
  {
    id: "lg4",
    admin: "Chinelo Umeh",
    action: "Banned buyer account",
    target: "Emeka Obi",
    type: "ban",
    time: "3h ago",
  },
  {
    id: "lg5",
    admin: "Ada Okafor",
    action: "Approved payout batch",
    target: "PB1 · ₦1.82M to 34 sellers",
    type: "payout",
    time: "5h ago",
  },
  {
    id: "lg6",
    admin: "Yusuf Danladi",
    action: "Verified KYC document",
    target: "Naija Cleaners · Business registration",
    type: "approve",
    time: "6h ago",
  },
  {
    id: "lg7",
    admin: "Ada Okafor",
    action: "Suspended seller",
    target: "TechDeals NG",
    type: "reject",
    time: "1d ago",
  },
  {
    id: "lg8",
    admin: "Chinelo Umeh",
    action: "Removed flagged review",
    target: "on TechDeals NG",
    type: "reject",
    time: "1d ago",
  },
];

export const ICONS = {
  approve: { icon: CheckmarkCircle24Filled, color: palette.success },
  reject: { icon: DismissCircle24Filled, color: palette.danger },
  refund: { icon: ArrowUndo24Filled, color: palette.warning },
  ban: { icon: PersonProhibited24Filled, color: palette.danger },
  payout: { icon: Wallet24Filled, color: palette.info },
};

export const TABS = [
  { key: "all", label: "All actions" },
  { key: "approve", label: "Approvals" },
  { key: "reject", label: "Rejections" },
  { key: "refund", label: "Refunds" },
  { key: "ban", label: "Bans" },
];
