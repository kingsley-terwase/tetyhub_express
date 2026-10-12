// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import { fileToBase64 } from "../categories";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { toFormData, formHeaders } from "./toFormDataGroup";

export const useCreateChildCategory = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const createChildCategory = async ({ name, subcategory_id, description, imageFile }) => {
        setLoading(true);
        try {
            if (!name || !subcategory_id) {
                notifyError("Name and parent subcategory are required");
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
                "/admin/childcategory/create",
                toFormData({ name, subcategory_id, description, image }),
                formHeaders
            );

            const { message, success, result } = response.data;
            if (!success) {
                notifyError(message || "Could not create child category");
                setLoading(false);
                return { success: false };
            }

            notifySuccess(message || "Child category added successfully");
            setLoading(false);
            // Create wraps the record in an array, same as subcategory create.
            return { success: true, result: Array.isArray(result) ? result[0] : result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not create child category"));
            setLoading(false);
            return { success: false };
        }
    };

    return { createChildCategory, loading };
};
