// @ts-nocheck
import { useState, useCallback } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { extractProductList } from "./extractProductList";

// all product data
export const usePublicProducts = () => {
    const [products, setProducts] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [loading, setLoading] = useState(false);
    const { error: notifyError } = useNotification();

    const fetchProducts = useCallback(async (params = {}) => {
        setLoading(true);
        try {
            const hasFilters = Object.keys(params).length > 0;
            const url = hasFilters ? "/products/search" : "/products";
            const response = await axiosInstance.get(url, { params });
            const { result, success, message } = response.data;

            if (!success) {
                notifyError(message || "Could not load products");
                setLoading(false);
                return { success: false, message };
            }

            setProducts(extractProductList(result));
            setPagination(result?.pagination || null);
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            const errorMessage = getErrorMessage(error, "Could not load products");
            notifyError(errorMessage);
            setLoading(false);
            return { success: false, message: errorMessage };
        }
    }, [notifyError]);

    return { products, pagination, loading, fetchProducts };
};
