// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";

/** POST /auth/sessions/revoke/{sessionId} */
export const useTerminateSession = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const terminateSession = async (sessionId) => {
        setLoading(true);
        try {
            await axiosInstance.post(`/auth/sessions/revoke/${sessionId}`);
            notifySuccess("Session terminated");
            setLoading(false);
            return { success: true };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not terminate session"));
            setLoading(false);
            return { success: false };
        }
    };

    return { terminateSession, loading };
};
