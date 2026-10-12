// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import { fileToBase64 } from "../categories";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { toFormData, formHeaders } from "./toFormDataGroup";

export const useUpdateSubcategory = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const updateSubcategory = async (id, { name, category_id, description, status, imageFile }) => {
        setLoading(true);
        try {
            const payload = { name, category_id, description, status };
            if (imageFile) {
                payload.image = await fileToBase64(imageFile);
            }

            const response = await axiosInstance.patch(
                `/admin/subcategory/update/${id}`,
                toFormData(payload),
                formHeaders
            );

            const { message, success, result } = response.data;
            if (!success) {
                notifyError(message || "Could not update subcategory");
                setLoading(false);
                return { success: false };
            }

            notifySuccess(message || "Subcategory updated successfully");
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not update subcategory"));
            setLoading(false);
            return { success: false };
        }
    };

    return { updateSubcategory, loading };
};
