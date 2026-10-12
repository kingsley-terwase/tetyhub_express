// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";

/** GET /vendor/product/{id} */
export const useProductDetail = () => {
    const [loading, setLoading] = useState(false);
    const { error: notifyError } = useNotification();

    const fetchProduct = async (id) => {
        setLoading(true);
        try {
            const response = await axiosInstance.get(`/vendor/product/${id}`);
            const { result, success, message } = response.data;

            if (!success || !result) {
                notifyError(message || "Could not load product");
                setLoading(false);
                return { success: false };
            }

            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load product"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchProduct, loading };
};
