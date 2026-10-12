// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useReveal } from "../../HomePage/Hooks";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useVerifyEmail, useResendVerification } from "@/Hooks/auth";
import { useState, useEffect } from "react";
import { FONT } from "./data";
import { radiusTokens } from "@/lib/theme";

/** State, data and handlers for VerifyEmailPage. */
export function useVerifyEmailPage() {
    const { fg, border, main } = useColor();
    const form = useReveal();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const { verifyEmail, loading: verifying } = useVerifyEmail();
    const { resendVerification, loading: resending } = useResendVerification();

    // "checking" | "success" | "error" | "idle" (no link params — direct visit)
    const [status, setStatus] = useState("checking");
    const [email, setEmail] = useState(searchParams.get("email") || "");
    const [resent, setResent] = useState(false);

    useEffect(() => {
        const urlEmail = searchParams.get("email");
        const urlToken = searchParams.get("token");

        if (!urlEmail || !urlToken) {
            setStatus("idle");
            return;
        }

        (async () => {
            const result = await verifyEmail({ email: urlEmail, token: urlToken });
            setStatus(result.success ? "success" : "error");
        })();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleResend = async (e) => {
        e.preventDefault();
        if (!email) return;
        const result = await resendVerification(email);
        if (result.success) setResent(true);
    };

    const inputSx = {
        "& .MuiOutlinedInput-root": {
            fontFamily: FONT,
            borderRadius: radiusTokens.md,
            color: fg.primary,
            "& fieldset": { borderColor: border.primary },
            "&:hover fieldset": { borderColor: main.primary },
            "&.Mui-focused fieldset": { borderColor: main.primary },
        },
    };

  return { email, fg, form, handleResend, inputSx, main, navigate, resending, resent, setEmail, status, verifying };
}
