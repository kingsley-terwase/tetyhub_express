// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { toFormData, formHeaders } from "./endpoint";

/** POST /auth/resend-verification */
export const useResendVerification = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const resendVerification = async (email) => {
        setLoading(true);
        try {
            const response = await axiosInstance.post(
                "/auth/resend-verification",
                toFormData({ email }),
                formHeaders
            );
            notifySuccess(response.data.message || "Verification email sent");
            setLoading(false);
            return { success: true };
        } catch (error) {
            const errorMessage = getErrorMessage(error, "Could not resend verification email");
            notifyError(errorMessage);
            setLoading(false);
            return { success: false, message: errorMessage };
        }
    };

    return { resendVerification, loading };
};

/** GET /auth/sessions — list active sessions for the current user */
export const useSessions = () => {
    const [loading, setLoading] = useState(false);
    const [sessions, setSessions] = useState([]);
    const { error: notifyError } = useNotification();

    const fetchSessions = async () => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/auth/sessions");
            console.log("Fetched sessions:", response.data.result);
            setSessions(response.data.result || []);

            setLoading(false);
            return { success: true };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load sessions"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchSessions, sessions, loading };
};
