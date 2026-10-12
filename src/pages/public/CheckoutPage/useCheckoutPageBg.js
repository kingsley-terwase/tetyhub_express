// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth";
import { useCart } from "@/Hooks/cart";
import { useState, useEffect, useMemo } from "react";
import { normalizeCart } from "./lib";
import { PROMO_CODES } from "./data";

/** Part of useCheckoutPage: bg, fg, border, main… */
export function useCheckoutPageBg() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();

  const user = useAuthStore((s) => s.user);
  const { cart, loading, fetchCart, fetchCheckoutPreview, checkout } = useCart();

  const [hasLoaded, setHasLoaded] = useState(false);
  const [loadError, setLoadError] = useState("");

  // Preview first (it can carry a real shipping fee / discount), falling
  // back to the plain cart endpoint if preview isn't available.
  useEffect(() => {
    (async () => {
      setLoadError("");
      let res = await fetchCheckoutPreview({ silent: true });
      if (!res?.success) {
        res = await fetchCart({ silent: true });
      }
      if (!res?.success) {
        setLoadError(res?.message || "We couldn't load your order details.");
      }
      setHasLoaded(true);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const {
    items,
    subtotal,
    discount: serverDiscount,
    shippingFee,
    total: serverTotal,
  } = useMemo(() => normalizeCart(cart), [cart]);

  // ---- contact + address ----
  const [contact, setContact] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone_one: "",
    phone_two: "",
    address: "",
    city: "",
    state: "",
    country: "Nigeria",
    zip_code: "",
  });
  const [contactSaved, setContactSaved] = useState(false);
  const [editingContact, setEditingContact] = useState(true);

  // Pre-fill from the logged-in user the moment it's available, without
  // ever overwriting something the person already typed. There's no
  // address on the user object today, so those fields just stay blank.
  useEffect(() => {
    if (!user) return;
    setContact((prev) => ({
      ...prev,
      firstname: prev.firstname || user.firstname || "",
      lastname: prev.lastname || user.lastname || "",
      email: prev.email || user.email || "",
      phone_one: prev.phone_one || user.phone || "",
    }));
  }, [user]);

  // ---- schedule ----
  const [schedule, setSchedule] = useState({ date: "", time: "", notes: "" });
  const [scheduleSaved, setScheduleSaved] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(false);

  // ---- payment ----
  const [payment, setPayment] = useState("card");
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "" });

  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [placing, setPlacing] = useState(false);

  // Server values first; local promo layered on top only while there's no
  // real coupon endpoint. If the server ever returns its own discount, we
  // don't also apply a client-side one on top of it.
  const promoDiscount = promo && serverDiscount === 0 ? Math.round(subtotal * promo.rate) : 0;
  const discount = serverDiscount + promoDiscount;
  const total = Math.max(0, serverTotal - promoDiscount);
  const itemCount = items.reduce((n, it) => n + it.qty, 0);

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setPromo({ code, rate: PROMO_CODES[code] });
      setPromoError("");
      setPromoInput("");
    } else {
      setPromo(null);
      setPromoError("That code isn't valid or has expired.");
    }
  };

  return { agreed, applyPromo, bg, border, card, checkout, contact, contactSaved, discount, editingContact, editingSchedule, fetchCart, fetchCheckoutPreview, fg, hasLoaded, itemCount, items, loadError, loading, main, navigate, payment, placing, promo, promoError, promoInput, schedule, scheduleSaved, setAgreed, setCard, setContact, setContactSaved, setEditingContact, setEditingSchedule, setHasLoaded, setLoadError, setPayment, setPlacing, setPromo, setPromoInput, setSchedule, setScheduleSaved, shippingFee, subtotal, total };
}
