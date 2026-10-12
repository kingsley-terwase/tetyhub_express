// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import { fileToBase64 } from "../categories";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { toFormData, formHeaders } from "./toFormDataGroup";

export const useUpdateChildCategory = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const updateChildCategory = async (id, { name, subcategory_id, description, status, imageFile }) => {
        setLoading(true);
        try {
            const payload = { name, subcategory_id, description, status };
            if (imageFile) {
                payload.image = await fileToBase64(imageFile);
            }

            const response = await axiosInstance.patch(
                `/admin/childcategory/update/${id}`,
                toFormData(payload),
                formHeaders
            );

            const { message, success, result } = response.data;
            if (!success) {
                notifyError(message || "Could not update child category");
                setLoading(false);
                return { success: false };
            }

            notifySuccess(message || "Child category updated successfully");
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not update child category"));
            setLoading(false);
            return { success: false };
        }
    };

    return { updateChildCategory, loading };
};
