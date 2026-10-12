export const KF_ID = "otl-keyframes";

export const steps = [
  "Placed",
  "Paid",
  "Processing",
  "Packed",
  "Shipped",
  "Delivered",
];

/** @type {Record<string, number>} */
export const statusStepMap = {
  pending: 1,
  processing: 3,
  shipped: 5,
  completed: 6,
  cancelled: 0,
  refunded: 0,
};
