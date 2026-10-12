// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";

export const useCategories = () => {
    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState([]);
    const { error: notifyError } = useNotification();

    const fetchCategories = async ({ offset = 0, limit = 20 } = {}) => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/admin/categories", { params: { offset, limit } });
            const { result, success, message } = response.data;

            if (!success) {
                notifyError(message || "Could not load categories");
                setLoading(false);
                return { success: false };
            }

            setCategories(result || []);
            setLoading(false);
            // No total count in this endpoint's response — a full page suggests
            // there may be more, used as a heuristic for enabling "Next".
            return { success: true, mightHaveMore: (result || []).length === limit };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load categories"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchCategories, categories, loading };
};
