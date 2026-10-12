// @ts-nocheck
import { useState, useEffect } from "react";
import axiosInstance from "@/Utils/AxiosInstance";
import { rules, formatNaira } from "@/config/platform";

// Whitelist of editable fields only. The GET-service response includes a
// bunch of read-only / joined columns (id, vendor_id, slug, created_at,
// currency_name, category_name, ...) that the update endpoint explicitly
// rejects ("<field> is not allowed"). Spreading the raw editingService
// object into form state — as this used to do — leaks all of those
// straight through to the submit payload. Only pull out what the form
// actually edits.
export function toFormState(service) {
    return {
        name: service.name || "",
        short_description: service.short_description || "",
        description: service.description || "",
        category_id: service.category_id ?? "",
        subcategory_id: service.subcategory_id ?? "",
        currency_id: service.currency_id ?? "",
        base_price: service.base_price ?? "",
        compare_at_price: service.compare_at_price ?? "",
        duration_mins: service.duration_mins ?? "",
        buffer_mins: service.buffer_mins ?? "",
        max_bookings_per_slot: service.max_bookings_per_slot ?? 1,
        location_type: service.location_type || "vendor_location",
        is_remote: Boolean(service.is_remote),
        cancellation_window_hours: service.cancellation_window_hours ?? "",
        cancellation_fee_percent: service.cancellation_fee_percent ?? "",
        tagsInput: (service.tags || []).join(", "),
        // API requires string status
        status: service.status === "paused" ? "paused" : "active",
        images: Array.isArray(service.images) ? service.images : [],
        thumbnail: service.thumbnail ?? "",
        meta_title: service.meta_title ?? "",
        meta_description: service.meta_description ?? "",
    };
}

export function usePickerData() {
    const [categories, setCategories] = useState([]);
    const [subcategories, setSubcategories] = useState([]);
    const [currencies, setCurrencies] = useState([]);

    useEffect(() => {
        axiosInstance
            .get("/categories")
            .then((r) => setCategories(r.data?.result || []));

        axiosInstance
            .get("/subcategories")
            .then((r) => setSubcategories(r.data?.result || []));

        axiosInstance
            .get("/currencies")
            .then((r) => setCurrencies(r.data?.result || []));
    }, []);

    return { categories, subcategories, currencies };
}

// Only base64 data URLs are things the user actually picked in this session
// (FileReader.readAsDataURL always produces "data:image/...;base64,...").
// Anything else in form.thumbnail / form.images at this point is an existing
// stored URL that came back from the API, which the update endpoint won't
// accept as a resubmission.
export const isNewUpload = (value) => typeof value === "string" && value.startsWith("data:");

// Converts a form field (which is always a string from inputs, or possibly
// "" for untouched optional fields) into a number for validation, without
// the string/number foot-guns that caused the old disabled-button bug:
//   - Number("") === 0, which silently passed checks like "> 100" even
//     though the field was actually empty / unset.
//   - Number(undefined) === NaN, Number(null) === 0 — inconsistent.
// This instead gives you an explicit NaN for "not a usable number" so every
// check below can treat "empty" and "invalid" the same way.
const toNum = (value) => {
    if (value === "" || value === null || value === undefined) return NaN;
    return Number(value);
};

// Single source of truth for whether the form can be submitted.
// Previously the Submit button's `disabled` prop and the guard clauses
// inside handleSubmit checked slightly different conditions (handleSubmit
// also rejected negative/NaN cancellation fees, which the disabled check
// never looked at) — so a form could look enabled, get clicked, and
// silently do nothing, or look disabled despite the input being valid.
// Every check now lives here, and both the button and the submit handler
// read from this one function.
export function getValidationErrors(form) {
    const errors = [];

    if (!form.name.trim()) errors.push("Name");

    if (form.category_id === "" || form.category_id === null || form.category_id === undefined) {
        errors.push("Category");
    }
    if (form.currency_id === "" || form.currency_id === null || form.currency_id === undefined) {
        errors.push("Currency");
    }

    const basePrice = toNum(form.base_price);
    if (Number.isNaN(basePrice) || basePrice <= 0) errors.push("Base price");
    // Plan B3: keep bookings small while the marketplace is learning.
    if (!Number.isNaN(basePrice) && basePrice > rules.maxBookingValue) {
        errors.push(`Base price (max ${formatNaira(rules.maxBookingValue)} during launch)`);
    }

    const duration = toNum(form.duration_mins);
    if (Number.isNaN(duration) || duration <= 0) errors.push("Duration (mins)");

    if (!form.thumbnail) errors.push("Thumbnail");

    const maxBookings = toNum(form.max_bookings_per_slot);
    if (Number.isNaN(maxBookings) || maxBookings < 1) {
        errors.push("Max bookings/slot (must be 1 or more)");
    }

    // Cancellation fee is optional — only validate it if the user put
    // something in it.
    if (form.cancellation_fee_percent !== "") {
        const fee = toNum(form.cancellation_fee_percent);
        if (Number.isNaN(fee) || fee < 0 || fee > 100) {
            errors.push("Cancellation fee % (must be 0–100)");
        }
    }

    if (form.compare_at_price !== "" && Number.isNaN(toNum(form.compare_at_price))) {
        errors.push("Compare-at price (invalid number)");
    }

    return errors;
}
