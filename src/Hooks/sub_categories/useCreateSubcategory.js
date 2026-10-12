// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import { fileToBase64 } from "../categories";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { toFormData, formHeaders } from "./toFormDataGroup";

export const useCreateSubcategory = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const createSubcategory = async ({ name, category_id, description, imageFile }) => {
        setLoading(true);
        try {
            if (!name || !category_id) {
                notifyError("Name and parent category are required");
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
                "/admin/subcategory/create",
                toFormData({ name, category_id, description, image }),
                formHeaders
            );

            const { message, success, result } = response.data;
            if (!success) {
                notifyError(message || "Could not create subcategory");
                setLoading(false);
                return { success: false };
            }

            notifySuccess(message || "Subcategory added successfully");
            setLoading(false);
            // Response wraps the new record in an array — normalize to a single object.
            return { success: true, result: Array.isArray(result) ? result[0] : result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not create subcategory"));
            setLoading(false);
            return { success: false };
        }
    };

    return { createSubcategory, loading };
};
