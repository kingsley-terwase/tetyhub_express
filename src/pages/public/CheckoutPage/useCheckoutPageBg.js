// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth";
import { useCart } from "@/Hooks/cart";
import { useState, useEffect, useMemo } from "react";
import { normalizeCart } from "./lib";
import { useAddresses } from "@/Hooks/account";
import { useCheckoutDelivery } from "./useCheckoutDelivery";

/** Part of useCheckoutPage: bg, fg, border, main… */
export function useCheckoutPageBg() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();

  const user = useAuthStore((s) => s.user);
  const { cart, loading, fetchCart, fetchCheckoutPreview, checkout } = useCart();

  const [hasLoaded, setHasLoaded] = useState(false);
  const [loadError, setLoadError] = useState("");

  // Load the plain cart first. /cart/preview-checkout needs live courier quote ids and answers 409
  // without them, so it is only called by the delivery step once the buyer has courier quotes.
  useEffect(() => {
    (async () => {
      setLoadError("");
      const res = await fetchCart({ silent: true });
      if (!res?.success) setLoadError(res?.message || "We couldn't load your order details.");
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

  // ---- delivery note (the quotes themselves live in `delivery`) ----
  const [schedule, setSchedule] = useState({ notes: "" });
  const [scheduleSaved, setScheduleSaved] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(false);

  // ---- payment ----
  const [payment, setPayment] = useState("card");
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "" });

  const [agreed, setAgreed] = useState(false);
  const [placing, setPlacing] = useState(false);

  // Totals come straight from the server (preview-checkout) so expected_total always matches.
  const discount = serverDiscount;
  const total = serverTotal;
  const itemCount = items.reduce((n, it) => n + it.qty, 0);

  // ---- saved addresses (pre-fill with the default one, never over what was typed) ----
  const { data: addresses = [] } = useAddresses();
  const pickAddress = (a) => setContact((prev) => ({ ...prev, firstname: a.firstname ?? prev.firstname, lastname: a.lastname ?? prev.lastname, phone_one: a.phone_one ?? prev.phone_one, phone_two: a.phone_two ?? "", address: a.address ?? "", city: a.city ?? "", state: a.state ?? "", country: a.country ?? "Nigeria", zip_code: a.zip_code ?? "" }));
  useEffect(() => {
    const def = addresses.find((a) => a.is_default);
    if (def && !contact.address) pickAddress(def);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [addresses]);

  // ---- courier quotes ----
  const delivery = useCheckoutDelivery({ items, contact, active: contactSaved && !editingContact, live: contactSaved && !editingContact && editingSchedule, fetchCheckoutPreview });

  return { addresses, agreed, bg, border, card, checkout, delivery, pickAddress, contact, contactSaved, discount, editingContact, editingSchedule, fetchCart, fetchCheckoutPreview, fg, hasLoaded, itemCount, items, loadError, loading, main, navigate, payment, placing, schedule, scheduleSaved, setAgreed, setCard, setContact, setContactSaved, setEditingContact, setEditingSchedule, setHasLoaded, setLoadError, setPayment, setPlacing, setSchedule, setScheduleSaved, shippingFee, subtotal, total };
}
