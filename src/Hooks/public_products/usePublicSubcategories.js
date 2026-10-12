// @ts-nocheck
import { useState, useCallback } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";

/** GET /subcategories — flat list, filter client-side by category_id */
export const usePublicSubcategories = () => {
    const [subcategories, setSubcategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const { error: notifyError } = useNotification();

    const fetchSubcategories = useCallback(async () => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/subcategories");
            const { result, success, message } = response.data;

            if (!success) {
                notifyError(message || "Could not load subcategories");
                setLoading(false);
                return { success: false };
            }

            setSubcategories(result || []);
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load subcategories"));
            setLoading(false);
            return { success: false };
        }
    }, [notifyError]);

    return { subcategories, loading, fetchSubcategories };
};
