// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useCreateChildCategory, useUpdateChildCategory } from "@/Hooks/child_categories";
import { useState, useEffect } from "react";
import { radiusTokens } from "@/lib/theme";

/** State, data and handlers for ChildCategoryFormModal. */
export function useChildCategoryFormModal({ open, onClose, onSaved, editingChildCategory }) {
    const { fg, border, main } = useColor();
    const { createChildCategory, loading: creating } = useCreateChildCategory();
    const { updateChildCategory, loading: updating } = useUpdateChildCategory();

    const [name, setName] = useState("");
    const [subcategoryId, setSubcategoryId] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState(true);
    const [imageFile, setImageFile] = useState(null);

    const isEditing = Boolean(editingChildCategory);
    const loading = creating || updating;

    useEffect(() => {
        if (open) {
            setName(editingChildCategory?.name || "");
            setSubcategoryId(editingChildCategory?.subcategory_id || "");
            setDescription(editingChildCategory?.description || "");
            setStatus(editingChildCategory?.status ?? true);
            setImageFile(null);
        }
    }, [open, editingChildCategory]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = isEditing
            ? await updateChildCategory(editingChildCategory.id, {
                name,
                subcategory_id: subcategoryId,
                description,
                status,
                imageFile,
            })
            : await createChildCategory({ name, subcategory_id: subcategoryId, description, imageFile });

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

  return { border, description, fg, fieldSx, handleSubmit, imageFile, isEditing, loading, main, name, setDescription, setImageFile, setName, setStatus, setSubcategoryId, status, subcategoryId };
}
