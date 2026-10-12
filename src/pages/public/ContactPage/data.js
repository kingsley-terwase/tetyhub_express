// @ts-nocheck
import { Mail24Filled, Call24Filled, Location24Filled, Clock24Filled } from "@fluentui/react-icons";
import { palette } from "@/lib/theme";

export const CONTACT_INFO = [
  {
    icon: Mail24Filled,
    color: palette.info,
    label: "Email us",
    value: "support@tetyhub.com",
  },
  {
    icon: Call24Filled,
    color: palette.success,
    label: "Call us",
    value: "+234 800 123 4567",
  },
  {
    icon: Location24Filled,
    color: palette.violet,
    label: "Visit us",
    value: "Nigeria",
  },
  {
    icon: Clock24Filled,
    color: palette.warning,
    label: "Support hours",
    value: "Mon–Sat, 8am–8pm WAT",
  },
];
