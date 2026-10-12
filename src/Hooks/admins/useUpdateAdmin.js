// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { toFormData, formHeaders } from "./toFormDataGroup";

/** PATCH /admin/admin/update/{adminId} */
export const useUpdateAdmin = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const updateAdmin = async (adminId, { firstname, lastname, phone }) => {
        setLoading(true);
        try {
            const response = await axiosInstance.patch(
                `/admin/admin/update/${adminId}`,
                toFormData({ firstname, lastname, phone }),
                formHeaders
            );

            const { message, success, result } = response.data;

            if (!success) {
                notifyError(message || "Could not update admin");
                setLoading(false);
                return { success: false };
            }

            notifySuccess(message || "Admin updated successfully");
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not update admin"));
            setLoading(false);
            return { success: false };
        }
    };

    return { updateAdmin, loading };
};
