// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useCreateAdmin, useUpdateAdmin } from "@/Hooks/admins";
import { useState, useEffect } from "react";
import { radiusTokens } from "@/lib/theme";

/** State, data and handlers for AdminFormModal. */
export function useAdminFormModal({ open, onClose, onSaved, editingAdmin }) {
    const { fg, border, main } = useColor();
    const { createAdmin, loading: creating } = useCreateAdmin();
    const { updateAdmin, loading: updating } = useUpdateAdmin();

    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    const isEditing = Boolean(editingAdmin);
    const loading = creating || updating;

    useEffect(() => {
        if (open) {
            setFirstname(editingAdmin?.firstname || "");
            setLastname(editingAdmin?.lastname || "");
            setEmail(editingAdmin?.email || "");
            setPhone(editingAdmin?.phone || "");
        }
    }, [open, editingAdmin]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = isEditing
            ? await updateAdmin(editingAdmin.admin_id, { firstname, lastname, phone })
            : await createAdmin({ firstname, lastname, email, phone });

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

  return { email, fg, fieldSx, firstname, handleSubmit, isEditing, lastname, loading, main, phone, setEmail, setFirstname, setLastname, setPhone };
}
