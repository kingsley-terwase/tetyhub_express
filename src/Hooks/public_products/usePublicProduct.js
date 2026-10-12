// @ts-nocheck
import { useState, useCallback } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { extractProductList } from "./extractProductList";

export const usePublicProduct = () => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(false);
    const [notFound, setNotFound] = useState(false);
    const { error: notifyError } = useNotification();

    const fetchProduct = useCallback(async (id) => {
        if (!id) return { success: false };
        setLoading(true);
        setNotFound(false);
        try {
            // Only /products (list) is confirmed to exist. There is no
            // confirmed single-product public endpoint. A previous version
            // of this hook tried GET /products/:id, then fell back to
            // /products/search?id=... — but that search endpoint's
            // validation schema explicitly rejects an "id" filter
            // ("id" is not allowed), so that fallback was guaranteed to
            // fail every time Attempt 1 also failed.
            // ⚠️ Not scalable for a large catalogue — ask backend for a
            // real GET /products/:id (or similar) once available, then
            // swap this back to a direct single-resource fetch.
            const listResponse = await axiosInstance.get("/products", {
                params: { limit: 100 },
            });
            const list = extractProductList(listResponse.data?.result);
            const found = list.find((p) => String(p.id) === String(id));

            if (found) {
                setProduct(found);
                setLoading(false);
                return { success: true, result: found };
            }

            setNotFound(true);
            setLoading(false);
            return { success: false };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load this product"));
            setLoading(false);
            return { success: false };
        }
    }, [notifyError]);

    return { product, loading, notFound, fetchProduct };
};
