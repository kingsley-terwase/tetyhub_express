// @ts-nocheck
import { useState } from "react";
import { useAuthStore } from "../../store/auth";
import { useNavigate } from "react-router-dom";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";

/** POST /auth/signout */
export const useLogout = () => {
    const [loading, setLoading] = useState(false);
    const clearAuth = useAuthStore((s) => s.clearAuth);
    const navigate = useNavigate(); // add this
    const { success: notifySuccess, error: notifyError } = useNotification();

    const logout = async () => {
        setLoading(true);
        try {
            await axiosInstance.post("/auth/signout");
            clearAuth();
            notifySuccess("Signed out successfully");
            setLoading(false);
            navigate("/login"); // add this — send them somewhere that actually exists
            return { success: true };
        } catch (error) {
            clearAuth();
            const errorMessage = getErrorMessage(error, "Sign out failed");
            notifyError(errorMessage);
            setLoading(false);
            navigate("/login"); // add this too — still logged out locally even if the API call failed
            return { success: false, message: errorMessage };
        }
    };

    return { logout, loading };
};
