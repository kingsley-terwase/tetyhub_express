import { useState } from "react";
import { Box } from "@mui/material";
import { Cart24Regular, Checkmark24Filled } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/Hooks/cart";
import { useAuthStore } from "@/store/auth";
import { useNotification } from "@/contexts/notification";
import { palette, radius, typefaces } from "@/lib/theme";

/** Slide-up "Add to cart" button. Uses POST /cart/items/add; sends guests to /login first. */
export default function AddToCart({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { info } = useNotification();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const [state, setState] = useState("idle");

  const onClick = async (e) => {
    e.stopPropagation();
    if (!isAuthenticated) return navigate("/login");
    if (product.isMock) return info("Sample product — connect the live catalogue to buy.");
    setState("busy");
    const res = await addToCart(product.id, 1);
    setState(res?.success ? "done" : "idle");
    if (res?.success) window.setTimeout(() => setState("idle"), 1800);
    return undefined;
  };

  return (
    <Box component="button" type="button" onClick={onClick} disabled={state === "busy"} className="th-add"
      sx={{ position: "absolute", left: 10, right: 10, bottom: 10, py: 1.1, border: 0, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 1, borderRadius: radius[5], fontFamily: typefaces.display, fontWeight: 800, fontSize: 14, color: "#fff", backgroundColor: state === "done" ? palette.success : palette.accent, transform: "translateY(140%)", transition: "transform .3s cubic-bezier(.2,.8,.2,1), background-color .2s", "@media (hover: none)": { transform: "none" }, "&:hover": { filter: "brightness(.94)" } }}>
      {state === "done" ? <Checkmark24Filled style={{ fontSize: 18 }} /> : <Cart24Regular style={{ fontSize: 18 }} />}
      {state === "busy" ? "Adding…" : state === "done" ? "Added!" : "Add to cart"}
    </Box>
  );
}
