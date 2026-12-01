// @ts-nocheck
import { Person24Regular, Box24Regular, Mail24Regular, Star24Regular, Heart24Regular, Bookmark24Regular, ArrowUndo24Regular, Settings24Regular, Location24Regular, LockClosed24Regular, ShieldCheckmark24Regular, History24Regular } from "@fluentui/react-icons";

/** Account sidebar. Every entry is backed by a live endpoint (see docs/API_COVERAGE.md). */
export const NAV_SECTIONS = [
  {
    group: "Account",
    items: [
      { key: "overview", label: "My Account", icon: Person24Regular },
      { key: "orders", label: "Orders", icon: Box24Regular },
      { key: "returns", label: "Returns", icon: ArrowUndo24Regular },
      { key: "inbox", label: "Notifications", icon: Mail24Regular },
      { key: "reviews", label: "To Review", icon: Star24Regular },
      { key: "wishlist", label: "Wishlist", icon: Heart24Regular },
      { key: "bookmarks", label: "Saved Services", icon: Bookmark24Regular },
    ],
  },
  {
    group: "Settings",
    items: [
      { key: "profile", label: "Account Management", icon: Settings24Regular },
      { key: "addresses", label: "Address Book", icon: Location24Regular },
      { key: "security", label: "Security", icon: ShieldCheckmark24Regular },
      { key: "activity", label: "Activity", icon: History24Regular },
      { key: "cookies", label: "Cookie Preferences", icon: LockClosed24Regular },
    ],
  },
];
