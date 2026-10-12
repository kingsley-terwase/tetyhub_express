import { palette } from "@/lib/theme";

export const columns = [
  { label: "" },
  { label: "Order" },
  { label: "Customer" },
  { label: "Date" },
  { label: "Items" },
  { label: "Total" },
  { label: "Channel" },
  { label: "Risk" },
  { label: "Status" },
  { label: "Actions" },
];

/** @type {string[]} */
export const avatarColors = [
  palette.primary,
  palette.violet,
  palette.success,
  palette.warning,
  palette.violet,
  palette.success,
  palette.warning,
  "#06b6d4",
  "#84cc16",
  palette.danger,
];

/** @type {Record<string, any>} */
export const orderDetails = {
  "ORD-7841": {
    items: [
      {
        name: "Wireless Mouse",
        variant: "Black",
        sku: "WM-22",
        qty: 1,
        price: 45,
      },
      {
        name: "Mechanical Keyboard",
        variant: "RGB",
        sku: "MK-11",
        qty: 1,
        price: 120,
      },
      { name: "USB-C Hub", variant: "6-in-1", sku: "UH-88", qty: 1, price: 60 },
    ],

    payment: {
      discount: -10,
      shipping: 15,
      tax: 8.5,
    },

    billing: {
      method: "Visa •••• 4242",
    },

    shipping: {
      method: "Express",
      carrier: "DHL",
      tracking: "DHL-8839201",
      eta: "Apr 04, 2026",
      address: "22 Broad Street, New York, NY, USA",
    },

    customer: {
      name: "Sarah Johnson",
      email: "sarah@email.com",
      phone: "+1 202 555 0148",
      orders: 12,
      tier: "Gold",
      avatar: "SJ",
      avatarColor: palette.primary,
    },

    notes: "Customer requested contactless delivery.",

    timeline: [
      { event: "Order Placed", time: "Mar 30, 09:10", actor: "Customer" },
      { event: "Payment Confirmed", time: "Mar 30, 09:12", actor: "System" },
      { event: "Packed", time: "Mar 30, 14:20", actor: "Warehouse" },
      { event: "Shipped", time: "Mar 31, 08:05", actor: "DHL" },
    ],
  },
};
