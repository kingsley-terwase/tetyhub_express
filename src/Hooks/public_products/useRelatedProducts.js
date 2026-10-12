// @ts-nocheck
import { useState, useCallback } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { extractProductList } from "./extractProductList";

/** GET /products/related/:id */
export const useRelatedProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const { error: notifyError } = useNotification();

    const fetchRelated = useCallback(async (productId) => {
        if (!productId) return { success: false, message: "productId is required" };
        setLoading(true);
        try {
            const response = await axiosInstance.get(`/products/related/${productId}`);
            const { result, success, message } = response.data;

            if (!success) {
                notifyError(message || "Could not load related products");
                setLoading(false);
                return { success: false };
            }

            setProducts(extractProductList(result));
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load related products"));
            setLoading(false);
            return { success: false };
        }
    }, [notifyError]);

    return { products, loading, fetchRelated };
};
