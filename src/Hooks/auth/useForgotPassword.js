// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { toFormData, formHeaders } from "./endpoint";

/** POST /auth/password-reset/request */
export const useForgotPassword = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const forgotPassword = async (email) => {
        setLoading(true);
        try {
            if (!email) {
                notifyError("Email is required");
                setLoading(false);
                return { success: false };
            }

            const response = await axiosInstance.post(
                "/auth/password-reset/request",
                toFormData({ email }),
                formHeaders
            );

            notifySuccess(response.data.message || "Check your email for a reset link");
            setLoading(false);
            return { success: true };
        } catch (error) {
            const errorMessage = getErrorMessage(error, "Could not send reset email");
            notifyError(errorMessage);
            setLoading(false);
            return { success: false, message: errorMessage };
        }
    };

    return { forgotPassword, loading };
};
