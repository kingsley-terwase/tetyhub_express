// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { useLogin } from "@/Hooks/auth";
import { useState } from "react";
import { typefaces, radiusTokens } from "@/lib/theme";

/** State, data and handlers for LoginForm. */
export function useLoginForm() {
  const { fg, border, main } = useColor();
  const navigate = useNavigate();
  const { login, loading } = useLogin();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login({ email, password });
    // useLogin handles the notification + redirect on success internally.
  };

  return { border, email, fg, handleSubmit, inputSx, loading, main, navigate, password, setEmail, setPassword, setShowPassword, showPassword };
}
