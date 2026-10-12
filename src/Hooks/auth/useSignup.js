// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { toFormData, formHeaders } from "./endpoint";

/** POST /auth/signup */
export const useSignup = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const signup = async ({ firstname, lastname, email, password, role }) => {
        setLoading(true);

        try {
            if (!firstname || !lastname || !email || !password) {
                const message = "All fields are required";
                notifyError(message);
                setLoading(false);
                return { success: false, message };
            }

            const response = await axiosInstance.post(
                "/auth/signup",
                toFormData({ firstname, lastname, email, password, role }),
                formHeaders
            );

            const { message, success, result } = response.data;

            if (!success) {
                notifyError(message || "Signup failed");
                setLoading(false);
                return { success: false, message };
            }

            notifySuccess(message || "Verification email sent, please check your email.");
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            const errorMessage = getErrorMessage(error, "Signup failed. Please try again.");
            notifyError(errorMessage);
            setLoading(false);
            return { success: false, message: errorMessage };
        }
    };

    return { signup, loading };
};
