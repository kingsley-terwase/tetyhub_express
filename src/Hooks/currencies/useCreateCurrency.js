// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";
import { toFormData, formHeaders } from "./toFormDataGroup";

/** POST /admin/currency/create */
export const useCreateCurrency = () => {
    const [loading, setLoading] = useState(false);
    const { success: notifySuccess, error: notifyError } = useNotification();

    const createCurrency = async ({ name, code }) => {
        setLoading(true);
        try {
            if (!name) {
                notifyError("Currency name is required");
                setLoading(false);
                return { success: false };
            }
            if (!code) {
                notifyError("Currency code is required");
                setLoading(false);
                return { success: false };
            }

            const response = await axiosInstance.post(
                "/admin/currency/create",
                toFormData({ name, code }),
                formHeaders
            );

            const { message, success, result } = response.data;
            if (!success) {
                notifyError(message || "Could not create currency");
                setLoading(false);
                return { success: false };
            }

            notifySuccess(message || "Currency added successfully");
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not create currency"));
            setLoading(false);
            return { success: false };
        }
    };

    return { createCurrency, loading };
};
