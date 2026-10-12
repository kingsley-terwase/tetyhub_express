// @ts-nocheck
import { useState, useCallback } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { extractProductList } from "./extractProductList";

/** GET /products/featured */
export const useFeaturedProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const { error: notifyError } = useNotification();

    const fetchFeatured = useCallback(async () => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/products/featured");
            const { result, success, message } = response.data;

            if (!success) {
                notifyError(message || "Could not load featured products");
                setLoading(false);
                return { success: false };
            }

            setProducts(extractProductList(result));
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load featured products"));
            setLoading(false);
            return { success: false };
        }
    }, [notifyError]);

    return { products, loading, fetchFeatured };
};
