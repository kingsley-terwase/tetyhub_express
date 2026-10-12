import {
  Camera24Regular,
  Cart24Regular,
  Home24Regular,
  Laptop24Regular,
  PaintBrush24Regular,
  ShoppingBag24Regular,
  Wrench24Regular,
} from "@fluentui/react-icons";

/** Floating category bubbles on the auth artwork: position + timing. */
export const BUBBLES = [
  { icon: Cart24Regular, label: "Products", top: "14%", left: "12%", delay: 0, size: 76 },
  { icon: Wrench24Regular, label: "Repairs", top: "24%", left: "64%", delay: 0.8, size: 64 },
  { icon: Camera24Regular, label: "Photography", top: "46%", left: "22%", delay: 1.6, size: 68 },
  { icon: PaintBrush24Regular, label: "Design", top: "58%", left: "70%", delay: 0.4, size: 72 },
  { icon: Laptop24Regular, label: "Tech", top: "76%", left: "30%", delay: 1.2, size: 60 },
  { icon: Home24Regular, label: "Home", top: "8%", left: "42%", delay: 2, size: 56 },
  { icon: ShoppingBag24Regular, label: "Deals", top: "82%", left: "74%", delay: 0.6, size: 58 },
];
