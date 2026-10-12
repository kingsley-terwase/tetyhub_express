// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { fileToBase64 } from "./fileToBase64";

export const useCreateProduct = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const createProduct = async ({ imageFiles = [], ...payload }) => {
        setLoading(true);
        try {
            if (!payload.name) {
                notifyError("Product name is required");
                setLoading(false);
                return { success: false };
            }
            if (!payload.price) {
                notifyError("Price is required");
                setLoading(false);
                return { success: false };
            }
            if (!payload.category_id) {
                notifyError("Category is required");
                setLoading(false);
                return { success: false };
            }
            if (!imageFiles.length) {
                notifyError("At least one image is required");
                setLoading(false);
                return { success: false };
            }

            const images = await Promise.all(imageFiles.map(fileToBase64));

            const response = await axiosInstance.post("/vendor/product/create", {
                ...payload,
                images,
            });

            const { message, success, result } = response.data;
            if (!success) {
                notifyError(message || "Could not create product");
                setLoading(false);
                return { success: false };
            }

            notifySuccess(message || "Product added successfully");
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not create product"));
            setLoading(false);
            return { success: false };
        }
    };

    return { createProduct, loading };
};
