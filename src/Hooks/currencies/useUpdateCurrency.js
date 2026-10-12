// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { toFormData, formHeaders } from "./toFormDataGroup";

/** PATCH /admin/currency/update/{id} */
export const useUpdateCurrency = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const updateCurrency = async (id, { name, code, status }) => {
        setLoading(true);
        try {
            const response = await axiosInstance.patch(
                `/admin/currency/update/${id}`,
                toFormData({ name, code, status }),
                formHeaders
            );

            const { message, success, result } = response.data;
            if (!success) {
                notifyError(message || "Could not update currency");
                setLoading(false);
                return { success: false };
            }

            notifySuccess(message || "Currency updated successfully");
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not update currency"));
            setLoading(false);
            return { success: false };
        }
    };

    return { updateCurrency, loading };
};
