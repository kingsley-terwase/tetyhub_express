// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { fileToBase64 } from "./fileToBase64";

export const useUpdateProduct = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const updateProduct = async (id, { imageFiles, ...payload }) => {
        setLoading(true);
        try {
            const body = { ...payload };

            if (imageFiles && imageFiles.length) {
                body.images = await Promise.all(imageFiles.map(fileToBase64));
            }

            const response = await axiosInstance.patch(`/vendor/product/update/${id}`, body);

            const { message, success, result } = response.data;
            if (!success) {
                notifyError(message || "Could not update product");
                setLoading(false);
                return { success: false };
            }

            notifySuccess(message || "Product updated successfully");
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not update product"));
            setLoading(false);
            return { success: false };
        }
    };

    return { updateProduct, loading };
};
