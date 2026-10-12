// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";

/** GET /admin/currencies — no offset/limit in the collection, so this returns the full list */
export const useCurrencies = () => {
    const [loading, setLoading] = useState(false);
    const [currencies, setCurrencies] = useState([]);
    const { error: notifyError } = useNotification();

    const fetchCurrencies = async () => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/admin/currencies");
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

/** GET /admin/currency/view/{id} */
export const useCurrencyDetail = () => {
    const [loading, setLoading] = useState(false);
    const { error: notifyError } = useNotification();

    const fetchCurrency = async (id) => {
        setLoading(true);
        try {
            const response = await axiosInstance.get(`/admin/currency/view/${id}`);
            const { result, success, message } = response.data;
            if (!success) {
                notifyError(message || "Could not load currency");
                setLoading(false);
                return { success: false };
            }
            setLoading(false);
            return { success: true, result };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load currency"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchCurrency, loading };
};
