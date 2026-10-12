// @ts-nocheck
import { ShieldCheckmark24Filled, Globe24Filled, People24Filled, Sparkle24Filled } from "@fluentui/react-icons";
import { palette } from "@/lib/theme";

export const VALUES = [
  {
    icon: ShieldCheckmark24Filled,
    color: palette.info,
    title: "Trust first",
    body: "Every seller is verified and every transaction is protected — trust isn't a feature, it's the foundation.",
  },
  {
    icon: Globe24Filled,
    color: palette.success,
    title: "Built for accessibility",
    body: "No huge fees, no complicated setup. Anyone with a product or skill can start selling in minutes.",
  },
  {
    icon: People24Filled,
    color: palette.violet,
    title: "Community-driven",
    body: "We grow when our sellers grow. Every feature we build starts with a real problem a real seller had.",
  },
  {
    icon: Sparkle24Filled,
    color: palette.warning,
    title: "Always improving",
    body: "The marketplace you use today won't be the same next month — we ship fast and listen closely.",
  },
];

export const STATS = [
  { value: 1840, suffix: "+", label: "Active sellers" },
  { value: 26000, suffix: "+", label: "Products & services listed" },
  { value: 2, suffix: "", label: "Countries served" },
  { value: 97, suffix: "%", label: "Customer satisfaction" },
];
