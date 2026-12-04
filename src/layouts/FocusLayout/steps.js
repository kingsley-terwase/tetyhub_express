export const STEPS = [
  { label: "Cart", path: "/cart" },
  { label: "Checkout", path: "/checkout" },
  { label: "Confirmation", path: "/order-confirmed" },
];

/** Index of the step the visitor is on (-1 when the page isn't part of the buying flow). */
export const stepIndex = (pathname) => STEPS.findIndex((s) => pathname.startsWith(s.path));
