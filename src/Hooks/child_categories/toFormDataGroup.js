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

export const useChildCategories = () => {
    const [loading, setLoading] = useState(false);
    const [childCategories, setChildCategories] = useState([]);
    const { error: notifyError } = useNotification();

    const fetchChildCategories = async ({ offset = 0, limit = 20 } = {}) => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/admin/childcategories", { params: { offset, limit } });
            const { result, success, message } = response.data;
            console.log("fetchChildCategories", result, success, message);
            if (!success) {
                notifyError(message || "Could not load child categories");
                setLoading(false);
                return { success: false };
            }
            setChildCategories(result || []);
            setLoading(false);
            return { success: true, mightHaveMore: (result || []).length === limit };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load child categories"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchChildCategories, childCategories, loading };
};

export const usePublicChildCategories = () => {
    const [loading, setLoading] = useState(false);
    const [childCategories, setChildCategories] = useState([]);
    const { error: notifyError } = useNotification();

    const fetchChildCategories = async ({ offset = 0, limit = 20 } = {}) => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/child-subcategories", { params: { offset, limit } });
            const { result, success, message } = response.data;
            if (!success) {
                notifyError(message || "Could not load child categories");
                setLoading(false);
                return { success: false };
            }
            setChildCategories(result || []);
            setLoading(false);
            return { success: true, mightHaveMore: (result || []).length === limit };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load child categories"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchChildCategories, childCategories, loading };
};

export const useChildCategoryDetail = () => {
    const [loading, setLoading] = useState(false);
    const { error: notifyError } = useNotification();

    const fetchChildCategory = async (id) => {
        setLoading(true);
        try {
            const response = await axiosInstance.get(`/admin/childcategory/view/${id}`);
            const { result, success, message } = response.data;
            if (!success) {
                notifyError(message || "Could not load child category");
                setLoading(false);
                return { success: false };
            }
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load child category"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchChildCategory, loading };
};
