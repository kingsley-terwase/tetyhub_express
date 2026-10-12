// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { useSignup } from "@/Hooks/auth";
import { useNotification } from "@/contexts/notification";
import { useState } from "react";
import { typefaces, radiusTokens } from "@/lib/theme";
import { ROLES } from "../constants";

/** State, data and handlers for RegisterForm. */
export function useRegisterForm({ role }) {
    const { fg, border, main } = useColor();
    const navigate = useNavigate();
    const { signup, loading } = useSignup();
    const { error: notifyError } = useNotification();

    const [showPassword, setShowPassword] = useState(false);
    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [agreed, setAgreed] = useState(false);

    const inputSx = {
        "& .MuiOutlinedInput-root": {
            fontFamily: typefaces.tertiary,
            borderRadius: radiusTokens.md,
            color: fg.primary,
            "& fieldset": { borderColor: border.primary },
            "&:hover fieldset": { borderColor: main.primary },
            "&.Mui-focused fieldset": { borderColor: main.primary },
        },
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password.length < 8) {
            notifyError("Password must be at least 8 characters");
            return;
        }
        if (!agreed) {
            notifyError("Please accept the Terms of Service and Privacy Policy");
            return;
        }

        const apiRole = ROLES.find((r) => r.id === role)?.apiRole;
        const result = await signup({ firstname, lastname, email, password, role: apiRole });

        if (result.success) {
            // Account isn't usable until the verification link is clicked —
            // send them to login rather than trying to sign them in directly.
            navigate("/login");
        }
    };

  return { agreed, border, email, fg, firstname, handleSubmit, inputSx, lastname, loading, main, password, setAgreed, setEmail, setFirstname, setLastname, setPassword, setShowPassword, showPassword };
}
