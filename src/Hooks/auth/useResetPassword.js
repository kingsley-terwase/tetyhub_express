// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { toFormData, formHeaders } from "./endpoint";

/**
 * Confirm a password reset. `email` and `token` come from the reset link's query string;
 * `newPassword` comes from the user's form.
 * NOTE: the API doc lists this endpoint as GET, which is unusual for something carrying a body.
 * Implemented as POST here — flag with your backend dev if it 404s/405s.
 */
export const useResetPassword = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const resetPassword = async ({ email, token, newPassword }) => {
        setLoading(true);
        try {
            const response = await axiosInstance.post(
                `/auth/password-reset/confirm?email=${encodeURIComponent(email)}&token=${encodeURIComponent(token)}`,
                toFormData({ new_password: newPassword }),
                formHeaders
            );

            notifySuccess(response.data.message || "Password reset successful");
            setLoading(false);
            return { success: true };
        } catch (error) {
            const errorMessage = getErrorMessage(error, "Could not reset password");
            notifyError(errorMessage);
            setLoading(false);
            return { success: false, message: errorMessage };
        }
    };

    return { resetPassword, loading };
};
