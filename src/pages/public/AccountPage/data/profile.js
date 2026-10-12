// @ts-nocheck
import { Person24Regular, Box24Regular, Mail24Regular, Star24Regular, Tag24Regular, Heart24Regular, PeopleCommunity24Regular, History24Regular, Settings24Regular, Wallet24Regular, Location24Regular, Megaphone24Regular, LockClosed24Regular, Delete24Regular } from "@fluentui/react-icons";

export const USER = {
  name: "Kingsley Terwase",
  email: "kingsley.terwase@email.com",
  phone: "+234 704 265 6559",
};

export const DEFAULT_ADDRESS = {
  label: "Home",
  name: "Kingsley Terwase",
  line: "One Man Village, Nasarawa",
  area: "Masaka, Nasarawa State",
  phone: "+234 704 265 6559",
};

export const NAV_SECTIONS = [
  {
    group: "Account",
    items: [
      { key: "overview", label: "My Account", icon: Person24Regular },
      { key: "orders", label: "Orders", icon: Box24Regular },
      { key: "inbox", label: "Inbox", icon: Mail24Regular },
      { key: "reviews", label: "Pending Reviews", icon: Star24Regular },
      { key: "vouchers", label: "Vouchers", icon: Tag24Regular },
      { key: "wishlist", label: "Wishlist", icon: Heart24Regular },
      {
        key: "sellers",
        label: "Followed Sellers",
        icon: PeopleCommunity24Regular,
      },
      { key: "recent", label: "Recently Viewed", icon: History24Regular },
    ],
  },
  {
    group: "Settings",
    items: [
      { key: "profile", label: "Account Management", icon: Settings24Regular },
      { key: "payment", label: "Payment Settings", icon: Wallet24Regular },
      { key: "addresses", label: "Address Book", icon: Location24Regular },
      {
        key: "newsletter",
        label: "Newsletter Preferences",
        icon: Megaphone24Regular,
      },
      {
        key: "cookies",
        label: "Cookie Preferences",
        icon: LockClosed24Regular,
      },
      {
        key: "close",
        label: "Close Account",
        icon: Delete24Regular,
        danger: true,
      },
    ],
  },
];

export const ORDERS = [
  {
    id: "TH-482913",
    date: "31 Jul 2026",
    item: "GALUIN Running Shoes",
    qty: 1,
    total: 12240,
    status: "Confirmed",
  },
  {
    id: "TH-471820",
    date: "18 Jul 2026",
    item: "Deep Home Cleaning",
    qty: 1,
    total: 12000,
    status: "Completed",
  },
  {
    id: "TH-465310",
    date: "02 Jul 2026",
    item: "Logo & Brand Identity",
    qty: 1,
    total: 45000,
    status: "Cancelled",
  },
];

export const MESSAGES = [
  {
    from: "SparkleCo",
    preview: "Just confirming your window cleaning for the 4th — see you then!",
    time: "2h ago",
    unread: true,
  },
  {
    from: "TetyHub Support",
    preview:
      "Your ticket TK-582013 has been resolved. Let us know if you need anything else.",
    time: "1d ago",
    unread: false,
  },
  {
    from: "GALUIN Official Store",
    preview: "Thanks for your order! Your item has been dispatched.",
    time: "3d ago",
    unread: false,
  },
];
