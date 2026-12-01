// @ts-nocheck
import { useState } from "react";
import { useAuthStore } from "../../store/auth";
import { useLocation, useNavigate } from "react-router-dom";
import { useNotification } from "@/contexts/notification";
import axiosInstance from "../../Utils/AxiosInstance";
import { ROLES, getRoleBasePath } from "../../lib/roles";
import { getErrorMessage } from "../../Utils/Msg";
import { toFormData, formHeaders } from "./endpoint";

/** POST /auth/signin */
export const useLogin = () => {
    const [loading, setLoading] = useState(false);
    const setAuth = useAuthStore((s) => s.setAuth);
    const navigate = useNavigate();
    const location = useLocation();
    const { success: notifySuccess, error: notifyError } = useNotification();

    const login = async ({ email, password }) => {
        setLoading(true);

        try {
            if (!email || !password) {
                const message = "Email and password are required";
                notifyError(message);
                setLoading(false);
                return { success: false, message };
            }

            const response = await axiosInstance.post(
                "/auth/signin",
                toFormData({ email, password }),
                formHeaders
            );

            const { result, message, success } = response.data;

            if (!success || !result) {
                notifyError(message || "Login failed");
                setLoading(false);
                return { success: false, message };
            }

            const { password: _omit, role, csrfToken, ...user } = result;
            const permission = { role };
            if (!Object.values(ROLES).includes(role)) {
                const msg = `Unrecognized role "${role}" returned by the server`;
                notifyError(msg);
                setLoading(false);
                return { success: false, message: msg };
            }

            setAuth({ user, permission, csrfToken });
            notifySuccess(message || "Login successful");
            setLoading(false);
            // Return to the page that sent them to /login (e.g. /checkout) when it makes sense for their role.
            const from = location.state?.from;
            const base = getRoleBasePath(permission);
            const back = from?.pathname && from.pathname !== "/login" && (!from.pathname.startsWith("/dashboard") || from.pathname.startsWith(base)) ? `${from.pathname}${from.search ?? ""}` : base;
            navigate(back);
            return { success: true, user, permission };
        } catch (error) {
            console.log("Login error response:", error.response?.data);
            const errorMessage = getErrorMessage(error, "Login failed. Please try again.");
            notifyError(errorMessage);
            setLoading(false);
            return { success: false, message: errorMessage };
        }
    };

    return { login, loading };
};
