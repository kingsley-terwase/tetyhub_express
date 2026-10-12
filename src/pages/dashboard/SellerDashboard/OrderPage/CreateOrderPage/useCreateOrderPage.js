import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuthStore } from "@/store/auth";
import { getRoleBasePath } from "@/lib/roles";
import { useOrderForm } from "./UseOrderForm";

/** State, data and handlers for CreateOrderPage. */
export function useCreateOrderPage() {
  const { fg, bg, border, main } = useColor();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { permission } = useAuthStore.getState();
  // @ts-ignore
  const base = getRoleBasePath(permission);

  const {
    form,
    errors,
    set,
    addItem,
    removeItem,
    updateQty,
    validate,
    reset,
    total,
  } = useOrderForm();

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: bg.secondary,
      "& fieldset": { borderColor: border.primary },
      "&:hover fieldset": { borderColor: fg.tertiary },
      "&.Mui-focused fieldset": { borderColor: main.primary },
    },
    "& input, & textarea, & .MuiSelect-select": {
      color: fg.primary,
      fontSize: 14,
    },
    "& .MuiFormLabel-root": { color: fg.tertiary, fontSize: 13 },
    "& .MuiFormHelperText-root": { fontSize: 11 },
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    console.log("order submitted", form);
    setLoading(false);
    reset();
    navigate("/orders");
  };

  return { addItem, base, bg, border, errors, fg, form, handleSubmit, inputSx, loading, main, navigate, removeItem, set, total, updateQty };
}
