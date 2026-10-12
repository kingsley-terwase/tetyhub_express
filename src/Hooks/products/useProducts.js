// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";

/** GET /vendor/products?offset=&limit= */
export const useProducts = () => {
    const [loading, setLoading] = useState(false);
    const [products, setProducts] = useState([]);
    const [total, setTotal] = useState(0);
    const { error: notifyError } = useNotification();

    const fetchProducts = async ({ offset = 0, limit = 20 } = {}) => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/vendor/products", { params: { offset, limit } });
            const { result, success, message } = response.data;

            if (!success || !result) {
                notifyError(message || "Could not load products");
                setLoading(false);
                return { success: false };
            }

            setProducts(result.data || []);
            setTotal(result.pagination?.total || 0);
            setLoading(false);
            return { success: true, hasNextPage: Boolean(result.pagination?.has_next_page) };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load products"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchProducts, products, total, loading };
};
