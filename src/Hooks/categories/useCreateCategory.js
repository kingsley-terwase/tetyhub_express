// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { fileToBase64, toFormData, formHeaders } from "./toFormDataGroup";

export const useCreateCategory = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const createCategory = async ({ name, description, type, imageFile }) => {
        setLoading(true);
        try {
            if (!name) {
                notifyError("Category name is required");
                setLoading(false);
                return { success: false };
            }
            if (!type) {
                notifyError("Category type is required");
                setLoading(false);
                return { success: false };
            }
            if (!imageFile) {
                notifyError("An image is required");
                setLoading(false);
                return { success: false };
            }

            const image = await fileToBase64(imageFile);

            const response = await axiosInstance.post(
                "/admin/category/create",
                toFormData({ name, description, type, image }),
                formHeaders
            );
            console.log(response)

            const { message, success, result } = response.data;
            if (!success) {
                notifyError(message || "Could not create category");
                setLoading(false);
                return { success: false };
            }

            notifySuccess(message || "Category added successfully");
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not create category"));
            setLoading(false);
            return { success: false };
        }
    };

    return { createCategory, loading };
};
