// @ts-nocheck
import { useState } from "react";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { getErrorMessage } from "../../Utils/Msg";

/** GET /admin/admins?offset=&limit=&search=&status= */
export const useAdmins = () => {
    const [loading, setLoading] = useState(false);
    const [admins, setAdmins] = useState([]);
    const [total, setTotal] = useState(0);
    const { error: notifyError } = useNotification();

    const fetchAdmins = async ({ offset = 0, limit = 10, search = "", status = "" } = {}) => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/admin/admins", {
                params: { offset, limit, search: search || undefined, status: status || undefined },
            });
            const { result, success, message } = response.data;

            if (!success || !result) {
                notifyError(message || "Could not load admins");
                setLoading(false);
                return { success: false };
            }

            setAdmins(result.rows || []);
            setTotal(result.total || 0);
            setLoading(false);
            return { success: true };
        } catch (error) {
            notifyError(getErrorMessage(error, "Could not load admins"));
            setLoading(false);
            return { success: false };
        }
    };

    return { fetchAdmins, admins, total, loading };
};
