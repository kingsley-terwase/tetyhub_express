// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";

export function toFormData(payload) {
    const params = new URLSearchParams();
    Object.entries(payload).forEach(([key, value]) => {
        if (value !== undefined && value !== null) params.append(key, String(value));
    });
    return params;
}

export const formHeaders = { headers: { "Content-Type": "application/x-www-form-urlencoded" } };

export function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

export const usePublicCategories = () => {
    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState([]);
    const { error: notifyError } = useNotification();

    const fetchCategories = async ({ offset = 0, limit = 20 } = {}) => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/categories", { params: { offset, limit } });
            const { result, success, message } = response.data;

            if (!success) {
                notifyError(message || "Could not load categories");
                setLoading(false);
                return { success: false };
            }

            setCategories(result || []);
            setLoading(false);
            return { success: true, mightHaveMore: (result || []).length === limit };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load categories"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchCategories, categories, loading };
};
