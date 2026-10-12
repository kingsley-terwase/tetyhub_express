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

export const usePublicSubcategories = () => {
    const [loading, setLoading] = useState(false);
    const [subcategories, setSubcategories] = useState([]);
    const { error: notifyError } = useNotification();

    const fetchSubcategories = async ({ offset = 0, limit = 100 } = {}) => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/subcategories", { params: { offset, limit } });
            const { result, success, message } = response.data;

            if (!success) {
                notifyError(message || "Could not load subcategories");
                setLoading(false);
                return { success: false };
            }

            setSubcategories(result || []);
            setLoading(false);
            return { success: true };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load subcategories"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchSubcategories, subcategories, loading };
};

export const useSubcategories = () => {
    const [loading, setLoading] = useState(false);
    const [subcategories, setSubcategories] = useState([]);
    const { error: notifyError } = useNotification();

    const fetchSubcategories = async () => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/admin/subcategories");
            const { result, success, message } = response.data;

            if (!success) {
                notifyError(message || "Could not load subcategories");
                setLoading(false);
                return { success: false };
            }

            setSubcategories(result || []);
            setLoading(false);
            return { success: true };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load subcategories"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchSubcategories, subcategories, loading };
};

export const useSubcategoryDetail = () => {
    const [loading, setLoading] = useState(false);
    const { error: notifyError } = useNotification();

    const fetchSubcategory = async (id) => {
        setLoading(true);
        try {
            const response = await axiosInstance.get(`/admin/subcategory/view/${id}`);
            const { result, success, message } = response.data;
            if (!success) {
                notifyError(message || "Could not load subcategory");
                setLoading(false);
                return { success: false };
            }
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load subcategory"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchSubcategory, loading };
};
