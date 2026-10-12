// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useCreateAdminType, useUpdateAdminType } from "@/Hooks/admin_roles";
import { useState, useEffect } from "react";
import { radiusTokens } from "@/lib/theme";

/** State, data and handlers for AdminTypeModal. */
export function useAdminTypeModal({ open, onClose, onSaved, editingType }) {
    const { fg, bg, border, main } = useColor();
    const { createAdminType, loading: creating } = useCreateAdminType();
    const { updateAdminType, loading: updating } = useUpdateAdminType();

    const [adminType, setAdminType] = useState("");
    const [resource, setResource] = useState("");
    const [description, setDescription] = useState("");
    const [scope, setScope] = useState("platform");
    const [status, setStatus] = useState(true);

    const isEditing = Boolean(editingType);
    const isSystem = Boolean(editingType?.is_system);
    const loading = creating || updating;

    // Reset (or prefill) the form every time the dialog opens.
    useEffect(() => {
        if (open) {
            setAdminType(editingType?.admin_type || "");
            setResource(editingType?.resource || "");
            setDescription(editingType?.description || "");
            setScope(editingType?.scope || "platform");
            setStatus(editingType?.status ?? true);
        }
    }, [open, editingType]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // For system roles, only send the fields the backend actually allows
        // to change — sending resource/scope unchanged is harmless, but this
        // keeps intent explicit rather than relying on "unchanged = accepted."
        const payload = isSystem
            ? { admin_type: adminType, description, status }
            : { admin_type: adminType, description, status, scope, resource };

        const result = isEditing
            ? await updateAdminType(editingType.id, payload)
            : await createAdminType(payload);

        if (result.success) {
            onSaved?.();
            onClose();
        }
    };

    const fieldSx = (disabled) => ({
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.sm ?? 8,
        px: 1.4,
        py: 1,
        mt: 0.3,
        opacity: disabled ? 0.55 : 1,
    });

  return { adminType, bg, border, description, fg, fieldSx, handleSubmit, isEditing, isSystem, loading, main, resource, scope, setAdminType, setDescription, setResource, setScope, setStatus, status };
}
