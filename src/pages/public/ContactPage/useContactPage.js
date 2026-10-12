// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState, useEffect } from "react";
import AOS from "aos";
import { typefaces, radiusTokens } from "@/lib/theme";

/** State, data and handlers for ContactPage. */
export function useContactPage() {
  const { bg, fg, border, main } = useColor();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 700, once: true, easing: "ease-out-cubic" });
  }, []);

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = () => {
    // TODO: wire to a real contact/support API once one exists
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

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

  return { bg, border, fg, form, handleSubmit, inputSx, main, setSubmitted, submitted, update };
}
