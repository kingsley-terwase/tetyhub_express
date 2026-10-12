// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { toFormData, formHeaders } from "./toFormDataGroup";

/**
 * POST /admin/admin/create — this only creates the underlying user account
 * and sends an invitation. The actual admin_id/scope/status record doesn't
 * exist until the invited person accepts it (a separate flow they complete
 * themselves via the invitation email — not something this form controls).
 */
export const useCreateAdmin = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const createAdmin = async ({ firstname, lastname, email, phone }) => {
        setLoading(true);
        try {
            if (!firstname || !lastname || !email) {
                notifyError("First name, last name, and email are required");
                setLoading(false);
                return { success: false };
            }

            const response = await axiosInstance.post(
                "/admin/admin/create",
                toFormData({ firstname, lastname, email, phone }),
                formHeaders
            );

            const { message, success, result } = response.data;

            if (!success) {
                notifyError(message || "Could not invite admin");
                setLoading(false);
                return { success: false };
            }

            notifySuccess(message || "Admin invited successfully");
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not invite admin"));
            setLoading(false);
            return { success: false };
        }
    };

    return { createAdmin, loading };
};
