// @ts-nocheck
import { useColor } from "@/contexts/color";
import { usePickerData, getValidationErrors, toFormState, isNewUpload } from "./lib";
import { useCreateService, useUpdateService } from "@/Hooks/services";
import { useState, useMemo, useEffect } from "react";
import { DEFAULT_FORM } from "./data";
import { radiusTokens } from "@/lib/theme";

/** State, data and handlers for ServiceFormModal. */
export function useServiceFormModal({
    open,
    onClose,
    onSaved,
    editingService,
}) {
    const { fg, border, main } = useColor();
    const { categories, subcategories, currencies } = usePickerData();

    const { createService, loading: creating } = useCreateService();
    const { updateService, loading: updating } = useUpdateService();

    const [form, setForm] = useState(DEFAULT_FORM);

    const patch = (p) => setForm((f) => ({ ...f, ...p }));

    const set = (key) => (e) =>
        patch({
            [key]: e.target.value,
        });

    const toggle = (key) => (e) =>
        patch({
            [key]: e.target.checked,
        });

    const isEditing = Boolean(editingService);
    const loading = creating || updating;

    const validationErrors = useMemo(() => getValidationErrors(form), [form]);
    const isValid = validationErrors.length === 0;

    useEffect(() => {
        if (!open) return;

        if (editingService) {
            setForm(toFormState(editingService));
        } else {
            setForm(DEFAULT_FORM);
        }
    }, [open, editingService]);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files || []);

        if (!files.length) return;

        const readers = files.map(
            (file) =>
                new Promise((resolve, reject) => {
                    const reader = new FileReader();

                    reader.onload = () => resolve(reader.result);
                    reader.onerror = reject;

                    reader.readAsDataURL(file);
                })
        );

        Promise.all(readers)
            .then((images) => {
                patch({
                    images: [...form.images, ...images],
                });
            })
            .catch(() => {
                console.error("Failed to read selected images.");
            });

        e.target.value = "";
    };

    const handleThumbnailChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = () => {
            patch({
                thumbnail: reader.result,
            });
        };

        reader.onerror = () => {
            console.error("Failed to read thumbnail.");
        };

        reader.readAsDataURL(file);

        e.target.value = "";
    };

    const removeImage = (index) => {
        patch({
            images: form.images.filter((_, i) => i !== index),
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Belt-and-suspenders: the button is already disabled when invalid,
        // but don't let a stale click (or a future change to the disabled
        // prop) slip a bad payload through.
        if (!isValid) return;

        const { tagsInput, images, thumbnail, ...rest } = form;

        const tags = tagsInput
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);

        const payload = {
            ...rest,

            category_id: Number(form.category_id),
            subcategory_id: form.subcategory_id
                ? Number(form.subcategory_id)
                : null,

            currency_id: Number(form.currency_id),

            base_price: Number(form.base_price),

            compare_at_price: form.compare_at_price
                ? Number(form.compare_at_price)
                : null,

            duration_mins: Number(form.duration_mins),

            buffer_mins: form.buffer_mins
                ? Number(form.buffer_mins)
                : 0,

            max_bookings_per_slot: Number(form.max_bookings_per_slot),

            cancellation_window_hours:
                form.cancellation_window_hours
                    ? Number(form.cancellation_window_hours)
                    : null,

            cancellation_fee_percent:
                form.cancellation_fee_percent === ""
                    ? 0
                    : Number(form.cancellation_fee_percent),

            is_remote: Boolean(form.is_remote),

            status: form.status,

            tags,

            meta_title: form.meta_title,

            meta_description: form.meta_description,
        };

        // Only resubmit thumbnail/images when they're fresh base64 uploads.
        // On create these are always new. On edit, if the user didn't touch
        // them, they're still the pre-existing URLs from the API and must
        // be left out entirely — sending them back trips the "must be a
        // valid PNG/JPEG/WebP base64 data URL" validation, and there's no
        // reason to resend unchanged media anyway.
        if (!isEditing || isNewUpload(thumbnail)) {
            payload.thumbnail = thumbnail;
        }

        const newImages = images.filter(isNewUpload);
        if (!isEditing || newImages.length) {
            payload.images = isEditing ? newImages : images;
        }

        const result = isEditing
            ? await updateService(editingService.id, payload)
            : await createService(payload);

        if (result.success) {
            onSaved?.();
            onClose();
        }
    };

    const fieldSx = {
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.sm ?? 8,
        px: 1.4,
        py: 1,
        mt: 0.3,
    };

  return { border, categories, currencies, fg, fieldSx, form, handleImageChange, handleSubmit, handleThumbnailChange, isEditing, isValid, loading, main, removeImage, set, subcategories, toggle, validationErrors };
}
