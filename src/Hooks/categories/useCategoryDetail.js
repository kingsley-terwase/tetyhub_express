// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";

export const useCategoryDetail = () => {
    const [loading, setLoading] = useState(false);
    const { error: notifyError } = useNotification();

    const fetchCategory = async (id) => {
        setLoading(true);
        try {
            const response = await axiosInstance.get(`/admin/category/view/${id}`);
            const { result, success, message } = response.data;
            if (!success) {
                notifyError(message || "Could not load category");
                setLoading(false);
                return { success: false };
            }
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load category"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchCategory, loading };
};
