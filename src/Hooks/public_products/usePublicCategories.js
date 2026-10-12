// @ts-nocheck
import { useState, useCallback } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";

/** GET /categories */
export const usePublicCategories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const { error: notifyError } = useNotification();

    const fetchCategories = useCallback(async () => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/categories", {
                params: { offset: 0, limit: 100 },
            });
            const { result, success, message } = response.data;

            if (!success) {
                notifyError(message || "Could not load categories");
                setLoading(false);
                return { success: false };
            }

            setCategories(result || []);
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load categories"));
            setLoading(false);
            return { success: false };
        }
    }, [notifyError]);

    return { categories, loading, fetchCategories };
};
