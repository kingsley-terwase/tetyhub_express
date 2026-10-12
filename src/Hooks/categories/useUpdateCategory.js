// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { fileToBase64, toFormData, formHeaders } from "./toFormDataGroup";

/**
 * PATCH /admin/category/update/{id}
 * ⚠️ Assumption: `imageFile` is optional here — if the user didn't pick a
 * new image, we omit the `image` field entirely rather than resending the
 * old one, trusting the backend to leave it unchanged. Confirm this holds;
 * if the backend instead clears the image when the field is absent, this
 * needs to resend the existing image URL instead.
 */
export const useUpdateCategory = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const updateCategory = async (id, { name, type, description, status, imageFile }) => {
        setLoading(true);
        try {
            const payload = { name, type, description, status };
            if (imageFile) {
                payload.image = await fileToBase64(imageFile);
            }

            const response = await axiosInstance.patch(
                `/admin/category/update/${id}`,
                toFormData(payload),
                formHeaders
            );
            console.log(response)

            const { message, success, result } = response.data;
            console.log("updateCategory response:", response.data);
            if (!success) {
                notifyError(message || "Could not update category");
                setLoading(false);
                return { success: false };
            }

            notifySuccess(message || "Category updated successfully");
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not update category"));
            setLoading(false);
            return { success: false };
        }
    };

    return { updateCategory, loading };
};
