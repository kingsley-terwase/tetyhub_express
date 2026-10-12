// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";

/** GET /admin/admin/view/{adminId} */
export const useAdminDetail = () => {
    const [loading, setLoading] = useState(false);
    const { error: notifyError } = useNotification();

    const fetchAdmin = async (adminId) => {
        setLoading(true);
        try {
            const response = await axiosInstance.get(`/admin/admin/view/${adminId}`);
            const { result, success, message } = response.data;

            if (!success || !result) {
                notifyError(message || "Could not load admin");
                setLoading(false);
                return { success: false };
            }

            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load admin"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchAdmin, loading };
};
