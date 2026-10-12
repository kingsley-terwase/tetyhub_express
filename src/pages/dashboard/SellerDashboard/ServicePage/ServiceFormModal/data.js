// @ts-nocheck
// Same "3 fixed options, no confirmed enum values" situation as location_type
// below — assumed based on common booking-service shapes. Confirm against
// the backend and adjust the `id`s if they differ.
export const LOCATION_TYPES = [
    { id: "vendor_location", label: "At vendor's location" },
    { id: "customer_location", label: "At customer's location" },
    { id: "remote", label: "Remote" },
];

export const DEFAULT_FORM = {
    name: "",
    short_description: "",
    description: "",
    category_id: "",
    subcategory_id: "",
    currency_id: "",
    base_price: "",
    compare_at_price: "",
    duration_mins: "",
    buffer_mins: "",
    max_bookings_per_slot: 1,
    location_type: "vendor_location",
    is_remote: false,
    cancellation_window_hours: "",
    cancellation_fee_percent: "",
    tagsInput: "",
    status: "active",

    // Added for API requirements
    images: [],
    thumbnail: "",
    meta_title: "",
    meta_description: "",
};
