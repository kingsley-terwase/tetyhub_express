/** Shared label + colour tone for booking / order / dispute states (vendor + admin screens). */
export const BOOKING_STATUS = {
  requested: { label: "Needs reply", tone: "warning" },
  confirmed: { label: "Confirmed · paid", tone: "info" },
  in_progress: { label: "In progress", tone: "primary" },
  awaiting_release: { label: "Awaiting release", tone: "accent" },
  completed: { label: "Completed", tone: "success" },
  disputed: { label: "Disputed", tone: "danger" },
  cancelled: { label: "Cancelled", tone: "neutral" },
};

export const ORDER_STATUS = {
  to_ship: { label: "Ready to ship", tone: "warning" },
  shipped: { label: "Shipped", tone: "info" },
  delivered: { label: "Delivered", tone: "success" },
};

export const DISPUTE_STATUS = {
  awaiting_provider: { label: "Your response needed", tone: "danger" },
  under_review: { label: "Under review", tone: "warning" },
  resolved: { label: "Resolved", tone: "success" },
};
