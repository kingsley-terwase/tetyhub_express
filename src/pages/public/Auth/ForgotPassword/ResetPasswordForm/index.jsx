// @ts-nocheck
import { useState } from "react";
import { Stack, Typography } from "@mui/material";

import { useNavigate, useSearchParams } from "react-router-dom";
import { useColor } from "@/contexts/color";
import { radiusTokens, typefaces } from "@/lib/theme";
import { useResetPassword } from "@/Hooks/auth";
import AppLoader from "@/Utils/AppLoader";
import NewPassword from "./NewPassword";
import PasswordUpdated from "./PasswordUpdated";

export default function ResetPasswordForm() {
    const { fg, border, main } = useColor();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { resetPassword, loading } = useResetPassword();

    const email = searchParams.get("email");
    const token = searchParams.get("token");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [done, setDone] = useState(false);

    const inputSx = {
        "& .MuiOutlinedInput-root": {
            fontFamily: typefaces.primary,
            borderRadius: radiusTokens.md,
            color: fg.primary,
            "& fieldset": { borderColor: border.primary },
            "&:hover fieldset": { borderColor: main.primary },
            "&.Mui-focused fieldset": { borderColor: main.primary },
        },
    };

    // If the link is missing its query params entirely, there's nothing to do here.
    if (!email || !token) {
        return (
            <Stack alignItems="center" gap={1.4} sx={{ py: 2, textAlign: "center" }}>
                <Typography sx={{ fontFamily: typefaces.primary, fontSize: 14, color: fg.secondary }}>
                    This reset link is missing or invalid. Please request a new one.
                </Typography>
                <Typography
                    onClick={() => navigate("/forgot-password")}
                    sx={{ fontFamily: typefaces.primary, fontSize: 13, fontWeight: 700, color: main.primary, cursor: "pointer" }}
                >
                    Request a new link
                </Typography>
            </Stack>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password.length < 8) return; // could add an inline error here if you want field-level feedback
        if (password !== confirmPassword) return;

        const result = await resetPassword({ email, token, newPassword: password });
        if (result.success) setDone(true);
    };

    if (done) {
        return (
            <PasswordUpdated fg={fg} main={main} navigate={navigate} />
        );
    }

    return (
        <>
            <AppLoader show={loading} tagline="Updating your password..." />

            <NewPassword confirmPassword={confirmPassword} fg={fg} handleSubmit={handleSubmit} inputSx={inputSx} loading={loading} main={main} password={password} setConfirmPassword={setConfirmPassword} setPassword={setPassword} setShowPassword={setShowPassword} showPassword={showPassword} />
        </>
    );
}