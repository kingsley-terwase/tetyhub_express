import { palette } from "@/lib/theme";

export const HISTORY = [
  {
    id: 1,
    title: "Order Created",
    date: "21 Sep, 2022 at 4:49",
    done: true,
    tags: [],
  },
  {
    id: 2,
    title: "Order status was changed to",
    date: null,
    done: false,
    status: "Quick Buy",
    tags: [
      { label: "New", color: palette.success },
      { label: "Quick Buy", color: "#0e69bf" },
    ],
    tagDate: "13 Sep, 2022 at 8:58",
  },
];

export const STATUS_OPTIONS = [
  "Quick Buy",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];
