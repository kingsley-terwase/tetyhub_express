// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useCreateSubcategory, useUpdateSubcategory } from "@/Hooks/sub_categories";
import { useState, useEffect } from "react";
import { radiusTokens } from "@/lib/theme";

/** State, data and handlers for SubcategoryFormModal. */
export function useSubcategoryFormModal({ open, onClose, onSaved, editingSubcategory }) {
    const { fg, border, main } = useColor();
    const { createSubcategory, loading: creating } = useCreateSubcategory();
    const { updateSubcategory, loading: updating } = useUpdateSubcategory();

    const [name, setName] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState(true);
    const [imageFile, setImageFile] = useState(null);

    const isEditing = Boolean(editingSubcategory);
    const loading = creating || updating;

    useEffect(() => {
        if (open) {
            setName(editingSubcategory?.name || "");
            setCategoryId(editingSubcategory?.category_id || "");
            setDescription(editingSubcategory?.description || "");
            setStatus(editingSubcategory?.status ?? true);
            setImageFile(null);
        }
    }, [open, editingSubcategory]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = isEditing
            ? await updateSubcategory(editingSubcategory.id, { name, category_id: categoryId, description, status, imageFile })
            : await createSubcategory({ name, category_id: categoryId, description, imageFile });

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

  return { border, categoryId, description, fg, fieldSx, handleSubmit, imageFile, isEditing, loading, main, name, setCategoryId, setDescription, setImageFile, setName, setStatus, status };
}
