// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";

export function toFormData(payload) {
    const params = new URLSearchParams();
    Object.entries(payload).forEach(([key, value]) => {
        if (value !== undefined && value !== null) params.append(key, String(value));
    });
    return params;
}

export const formHeaders = { headers: { "Content-Type": "application/x-www-form-urlencoded" } };

/** GET /currencies — public, used to populate currency pickers on vendor forms */
export const usePublicCurrencies = () => {
    const [loading, setLoading] = useState(false);
    const [currencies, setCurrencies] = useState([]);
    const { error: notifyError } = useNotification();

    const fetchCurrencies = async () => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/currencies");
            const { result, success, message } = response.data;

            if (!success) {
                notifyError(message || "Could not load currencies");
                setLoading(false);
                return { success: false };
            }

            setCurrencies(result || []);
            setLoading(false);
            return { success: true };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load currencies"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchCurrencies, currencies, loading };
};
