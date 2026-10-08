// @ts-nocheck
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { keyframes } from "@emotion/react";
import { Box, Stack, Typography, InputBase, CircularProgress } from "@mui/material";
import {
  LockClosed24Regular,
  ShieldCheckmark24Regular,
  Tag24Regular,
  CheckmarkCircle24Filled,
  Person24Regular,
  Mail24Regular,
  Call24Regular,
  Location24Regular,
  Calendar24Regular,
  Clock24Regular,
  Info24Regular,
  Edit24Regular,
} from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { spacingTokens, radiusTokens } from "@/lib/theme";
import { useAuthStore } from "@/store/auth";
import { useCart } from "@/Hooks/cart";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pop = keyframes`
  0% { transform: scale(0.9); opacity: 0.4; }
  100% { transform: scale(1); opacity: 1; }
`;

// Client-side only until a real coupon endpoint exists (confirmed: none yet).
// The server's own `discount`/`coupon` fields always win if it ever returns
// a non-zero discount — this just layers on top for now.
const PROMO_CODES = {
  WELCOME10: 0.1,
};

// UI payment options, each mapped to the actual gateway string the checkout
// API expects. Every option routes to "paystack" today since that's the
// only gateway confirmed wired server-side.
const PAYMENT_METHODS = [
  { key: "card", label: "Debit / Credit Card", hint: "Visa, Mastercard, Verve", gateway: "paystack" },
  { key: "transfer", label: "Bank Transfer", hint: "Instant, via your bank app", gateway: "paystack" },
  { key: "ussd", label: "USSD", hint: "Dial code from any phone", gateway: "paystack" },
  { key: "on_completion", label: "Pay on completion", hint: "Available for select providers", gateway: "paystack" },
];

const CURRENCY = "₦";
const money = (n) => `${CURRENCY}${Number(n || 0).toLocaleString("en-NG")}`;

function makeIdempotencyKey() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `checkout-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

// ---------------------------------------------------------------------------
// Same normalization shape as CartPage.jsx, so both pages agree on what a
// cart item looks like regardless of whether the data came from
// /cart/preview-checkout or the /cart/items fallback.
// ---------------------------------------------------------------------------
function normalizeItem(raw) {
  return {
    id: raw.id,
    title: raw.product_name ?? raw.title ?? "Item",
    image: raw.thumbnail ?? raw.image ?? "",
    price: Number(raw.price ?? 0),
    qty: Number(raw.quantity ?? raw.qty ?? 1),
    sellerName: raw.seller_name ?? raw.seller?.name ?? null,
  };
}

function normalizeCart(cart) {
  if (!cart) {
    return { items: [], subtotal: 0, discount: 0, shippingFee: null, total: 0 };
  }
  const items = (cart.items ?? []).map(normalizeItem);
  const itemsSum = items.reduce((s, it) => s + it.price * it.qty, 0);
  const subtotal = Number(cart.subtotal ?? itemsSum);
  const discount = Number(cart.discount ?? 0);
  // /cart/items (the fallback) has no shipping info; null = "not known yet".
  const shippingFee = cart.shipping_fee != null ? Number(cart.shipping_fee) : null;
  const total = Number(cart.total ?? subtotal - discount + (shippingFee ?? 0));
  return { items, subtotal, discount, shippingFee, total };
}

export default function CheckoutPage() {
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

  const contactComplete =
    contact.firstname.trim() &&
    contact.lastname.trim() &&
    contact.phone_one.trim() &&
    contact.address.trim() &&
    contact.city.trim() &&
    contact.state.trim() &&
    contact.country.trim();
  const scheduleComplete = schedule.date && schedule.time;

  const saveContact = () => {
    if (!contactComplete) return;
    setContactSaved(true);
    setEditingContact(false);
    if (!scheduleSaved) setEditingSchedule(true);
  };

  const saveSchedule = () => {
    if (!scheduleComplete) return;
    setScheduleSaved(true);
    setEditingSchedule(false);
  };

  const canPlaceOrder =
    contactComplete && scheduleComplete && agreed && !placing && !loading && items.length > 0;

  const handlePlaceOrder = useCallback(async () => {
    if (!canPlaceOrder) return;
    setPlacing(true);

    const activeGateway = PAYMENT_METHODS.find((m) => m.key === payment)?.gateway ?? "paystack";

    const orderDetails = {
      firstname: contact.firstname,
      lastname: contact.lastname,
      phone_one: contact.phone_one,
      phone_two: contact.phone_two || undefined,
      address: contact.address,
      city: contact.city,
      state: contact.state,
      country: contact.country,
      zip_code: contact.zip_code,
      note: schedule.notes || undefined,
      email: contact.email,
      gateway: activeGateway,
      expected_currency: "NGN",
      expected_total: total.toFixed(2),
      idempotency_key: makeIdempotencyKey(),
    };

    const res = await checkout(orderDetails);
    setPlacing(false);

    // checkout() already fires notifyError internally on failure.
    if (!res.success) return;

    const authorizationUrl = res.result?.payment?.authorization_url;
    if (authorizationUrl) {
      // Real navigation away from the app, not a client-side route.
      window.location.href = authorizationUrl;
      return;
    }

    navigate("/order-confirmed", {
      state: { orderId: res.result?.order_id, total, items, contact, schedule },
    });
  }, [canPlaceOrder, payment, contact, schedule, total, items, checkout, navigate]);

  // ---------------- INITIAL LOAD ----------------
  if (!hasLoaded) {
    return (
      <Box sx={{ backgroundColor: bg.primary, minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <CircularProgress sx={{ color: main.primary }} />
      </Box>
    );
  }

  // ---------------- LOAD ERROR ----------------
  if (loadError && items.length === 0) {
    return (
      <Box sx={{ backgroundColor: bg.primary, minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", px: 2 }}>
        <Stack alignItems="center" textAlign="center" gap={1.5} sx={{ maxWidth: 380 }}>
          <Typography sx={{ fontFamily: "Syne", fontWeight: 700, fontSize: 20, color: fg.primary }}>
            We couldn't load your order details
          </Typography>
          <Typography sx={{ fontSize: 14, color: fg.secondary, lineHeight: 1.6 }}>{loadError}</Typography>
          <Box
            onClick={async () => {
              setHasLoaded(false);
              let res = await fetchCheckoutPreview({ silent: true });
              if (!res?.success) res = await fetchCart({ silent: true });
              if (!res?.success) setLoadError(res?.message || "We couldn't load your order details.");
              else setLoadError("");
              setHasLoaded(true);
            }}
            sx={{ mt: 1, backgroundColor: main.primary, color: "#fff", borderRadius: radiusTokens.md, px: 3, py: 1.2, cursor: "pointer", fontFamily: "Poppins", fontWeight: 700, fontSize: 14 }}
          >
            Try again
          </Box>
        </Stack>
      </Box>
    );
  }

  // ---------------- EMPTY CART ----------------
  if (items.length === 0) {
    return (
      <Box sx={{ backgroundColor: bg.primary, minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", px: 2 }}>
        <Stack alignItems="center" textAlign="center" gap={1.5} sx={{ maxWidth: 380 }}>
          <Typography sx={{ fontFamily: "Syne", fontWeight: 700, fontSize: 22, color: fg.primary }}>
            Your cart is empty
          </Typography>
          <Typography sx={{ fontSize: 14, color: fg.secondary, lineHeight: 1.6 }}>
            Add something to your cart before checking out.
          </Typography>
          <Box
            onClick={() => navigate("/products")}
            sx={{ mt: 1, backgroundColor: main.primary, color: "#fff", borderRadius: radiusTokens.md, px: 3, py: 1.2, cursor: "pointer", fontFamily: "Poppins", fontWeight: 700, fontSize: 14 }}
          >
            Browse products
          </Box>
        </Stack>
      </Box>
    );
  }

  // ---------------- MAIN CHECKOUT ----------------
  return (
    <Box sx={{ backgroundColor: bg.primary, width: "100%", overflowX: "hidden" }}>
      <Box sx={{ px: { xs: 2, sm: 3, md: spacingTokens.xl }, pt: { xs: 2, sm: 3, md: spacingTokens.lg }, pb: { xs: 1, sm: 1.5, md: 2 }, maxWidth: 1200, mx: "auto" }}>
        <Typography sx={{ fontFamily: "Syne", fontWeight: 700, fontSize: { xs: 20, sm: 24, md: 30 }, color: fg.primary }}>
          Checkout
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 7.2fr) minmax(0, 4.8fr)" },
          gap: { xs: 2, sm: spacingTokens.md ?? 2, md: spacingTokens.xl },
          px: { xs: 2, sm: 3, md: spacingTokens.xl },
          pb: { xs: 4, sm: 6, md: 8 },
          maxWidth: 1200,
          width: "100%",
          boxSizing: "border-box",
          mx: "auto",
          alignItems: "start",
          overflowX: "hidden",
        }}
      >
        {/* ---------------- LEFT: steps ---------------- */}
        <Stack gap={{ xs: 1.6, sm: spacingTokens.md ?? 2 }} sx={{ minWidth: 0, order: { xs: 2, md: 1 } }}>
          {/* STEP 1 — contact + address */}
          <StepShell
            number={1}
            title="Contact & delivery address"
            complete={contactSaved}
            editing={editingContact}
            onChangeClick={() => setEditingContact(true)}
            border={border}
            fg={fg}
            main={main}
          >
            {!editingContact && contactSaved ? (
              <Stack gap={0.3} sx={{ pl: { xs: 0, sm: 4.4 } }}>
                <Typography sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}>
                  {contact.firstname} {contact.lastname}
                </Typography>
                <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
                  {contact.address}
                  {contact.city ? `, ${contact.city}` : ""}
                  {contact.state ? `, ${contact.state}` : ""}
                </Typography>
                <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
                  {contact.phone_one}
                  {contact.email ? ` · ${contact.email}` : ""}
                </Typography>
              </Stack>
            ) : (
              <Box>
                <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ minWidth: 0 }}>
                  <Field label="First name" value={contact.firstname} onChange={(v) => setContact({ ...contact, firstname: v })} placeholder="Ada" icon={Person24Regular} {...{ border, fg }} />
                  <Field label="Last name" value={contact.lastname} onChange={(v) => setContact({ ...contact, lastname: v })} placeholder="Okafor" {...{ border, fg }} />
                </Stack>
                <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mt: 1.4 }}>
                  <Field label="Email address" value={contact.email} onChange={(v) => setContact({ ...contact, email: v })} placeholder="ada@email.com" icon={Mail24Regular} {...{ border, fg }} />
                  <Field label="Phone number" value={contact.phone_one} onChange={(v) => setContact({ ...contact, phone_one: v })} placeholder="080X XXX XXXX" icon={Call24Regular} {...{ border, fg }} />
                </Stack>
                <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mt: 1.4 }}>
                  <Field label="Alt. phone (optional)" value={contact.phone_two} onChange={(v) => setContact({ ...contact, phone_two: v })} placeholder="Optional" {...{ border, fg }} />
                </Stack>
                <Box sx={{ mt: 1.4 }}>
                  <Field label="Address" value={contact.address} onChange={(v) => setContact({ ...contact, address: v })} placeholder="12 Admiralty Way, Lekki Phase 1" icon={Location24Regular} full {...{ border, fg }} />
                </Box>
                <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mt: 1.4 }}>
                  <Field label="City" value={contact.city} onChange={(v) => setContact({ ...contact, city: v })} placeholder="Karu" {...{ border, fg }} />
                  <Field label="State" value={contact.state} onChange={(v) => setContact({ ...contact, state: v })} placeholder="Nasarawa" {...{ border, fg }} />
                </Stack>
                <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mt: 1.4 }}>
                  <Field label="Country" value={contact.country} onChange={(v) => setContact({ ...contact, country: v })} placeholder="Nigeria" {...{ border, fg }} />
                  <Field label="Zip / postal code" value={contact.zip_code} onChange={(v) => setContact({ ...contact, zip_code: v })} placeholder="970101" {...{ border, fg }} />
                </Stack>
                <Box
                  onClick={saveContact}
                  sx={{ display: { xs: "flex", sm: "inline-flex" }, alignItems: "center", justifyContent: "center", width: { xs: "100%", sm: "auto" }, mt: 1.8, backgroundColor: contactComplete ? main.primary : border.primary, color: "#fff", borderRadius: radiusTokens.sm ?? 8, px: 2.4, py: 1, minHeight: 44, fontSize: 13, fontWeight: 700, fontFamily: "Poppins", cursor: contactComplete ? "pointer" : "not-allowed" }}
                >
                  Save & continue
                </Box>
              </Box>
            )}
          </StepShell>

          {/* STEP 2 — schedule */}
          <StepShell
            number={2}
            title="Booking schedule"
            complete={scheduleSaved}
            editing={editingSchedule}
            onChangeClick={() => setEditingSchedule(true)}
            disabled={!contactSaved}
            border={border}
            fg={fg}
            main={main}
          >
            {!editingSchedule && scheduleSaved ? (
              <Stack gap={0.3} sx={{ pl: { xs: 0, sm: 4.4 } }}>
                <Typography sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}>
                  {schedule.date} · {schedule.time}
                </Typography>
                {schedule.notes && <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>Note: {schedule.notes}</Typography>}
              </Stack>
            ) : contactSaved ? (
              <Box sx={{ pl: { xs: 0, sm: 4.4 } }}>
                <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ minWidth: 0 }}>
                  <Field label="Preferred date" value={schedule.date} onChange={(v) => setSchedule({ ...schedule, date: v })} placeholder="e.g. 4 Aug 2026" icon={Calendar24Regular} {...{ border, fg }} />
                  <Field label="Preferred time" value={schedule.time} onChange={(v) => setSchedule({ ...schedule, time: v })} placeholder="e.g. 10:00 AM" icon={Clock24Regular} {...{ border, fg }} />
                </Stack>
                <Box sx={{ mt: 1.4 }}>
                  <Typography sx={{ fontSize: 12, fontWeight: 600, color: fg.secondary, mb: 0.6 }}>Notes for the provider (optional)</Typography>
                  <Box sx={{ border: `1px solid ${border.primary}`, borderRadius: radiusTokens.sm ?? 8, px: 1.4, py: 1 }}>
                    <InputBase
                      value={schedule.notes}
                      onChange={(e) => setSchedule({ ...schedule, notes: e.target.value })}
                      placeholder="Gate code, parking instructions, or anything they should know..."
                      multiline
                      minRows={2}
                      sx={{ fontSize: 13, width: "100%", color: fg.primary }}
                    />
                  </Box>
                </Box>
                <Box
                  onClick={saveSchedule}
                  sx={{ display: { xs: "flex", sm: "inline-flex" }, alignItems: "center", justifyContent: "center", width: { xs: "100%", sm: "auto" }, mt: 1.8, backgroundColor: scheduleComplete ? main.primary : border.primary, color: "#fff", borderRadius: radiusTokens.sm ?? 8, px: 2.4, py: 1, minHeight: 44, fontSize: 13, fontWeight: 700, fontFamily: "Poppins", cursor: scheduleComplete ? "pointer" : "not-allowed" }}
                >
                  Save & continue
                </Box>
              </Box>
            ) : (
              <Typography sx={{ fontSize: 12.5, color: fg.tertiary, pl: { xs: 0, sm: 4.4 } }}>
                Add your delivery address first.
              </Typography>
            )}
          </StepShell>

          {/* STEP 3 — payment */}
          <StepShell number={3} title="Payment method" complete={false} editing hideChange disabled={!scheduleSaved} border={border} fg={fg} main={main}>
            {scheduleSaved ? (
              <Box sx={{ pl: { xs: 0, sm: 4.4 }, minWidth: 0 }}>
                <Stack gap={1} sx={{ minWidth: 0 }}>
                  {PAYMENT_METHODS.map((m) => (
                    <Box
                      key={m.key}
                      onClick={() => setPayment(m.key)}
                      sx={{ display: "flex", alignItems: "center", gap: 1.2, minWidth: 0, border: `1px solid ${payment === m.key ? main.primary : border.primary}`, backgroundColor: payment === m.key ? `${main.primary}0a` : "transparent", borderRadius: radiusTokens.sm ?? 8, px: 1.6, py: 1.2, minHeight: 44, cursor: "pointer", transition: "all 0.15s ease" }}
                    >
                      <Box sx={{ width: 18, height: 18, borderRadius: "50%", border: `2px solid ${payment === m.key ? main.primary : border.primary}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        {payment === m.key && <Box sx={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: main.primary }} />}
                      </Box>
                      <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
                        <Typography sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}>{m.label}</Typography>
                        <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>{m.hint}</Typography>
                      </Stack>
                    </Box>
                  ))}
                </Stack>

                {payment === "card" && (
                  <Box sx={{ mt: 1.6, animation: `${fadeUp} 0.3s ease-out both` }}>
                    <Field label="Card number" value={card.number} onChange={(v) => setCard({ ...card, number: v })} placeholder="1234 5678 9012 3456" full {...{ border, fg }} />
                    <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mt: 1.4, minWidth: 0 }}>
                      <Field label="Expiry" value={card.expiry} onChange={(v) => setCard({ ...card, expiry: v })} placeholder="MM/YY" {...{ border, fg }} />
                      <Field label="CVV" value={card.cvv} onChange={(v) => setCard({ ...card, cvv: v })} placeholder="123" {...{ border, fg }} />
                    </Stack>
                    <InlineNote bg={bg} fg={fg}>
                      You'll be redirected to Paystack's secure page to enter your card details and complete payment.
                    </InlineNote>
                  </Box>
                )}
                {payment === "transfer" && (
                  <InlineNote bg={bg} fg={fg}>
                    A one-time account number will be generated after you place the order — transfer the exact total and your booking confirms automatically.
                  </InlineNote>
                )}
                {payment === "ussd" && (
                  <InlineNote bg={bg} fg={fg}>
                    You'll get a USSD code to dial from your registered bank phone number after placing the order.
                  </InlineNote>
                )}
                {payment === "on_completion" && (
                  <InlineNote bg={bg} fg={fg}>
                    Pay the provider directly once the job is done. Only available for providers who've opted in.
                  </InlineNote>
                )}
              </Box>
            ) : (
              <Typography sx={{ fontSize: 12.5, color: fg.tertiary, pl: { xs: 0, sm: 4.4 } }}>
                Finish the previous steps to choose a payment method.
              </Typography>
            )}
          </StepShell>
        </Stack>

        {/* ---------------- RIGHT: order summary ---------------- */}
        <Box sx={{ order: { xs: 1, md: 2 }, position: { xs: "static", md: "sticky" }, top: spacingTokens.lg, alignSelf: "flex-start", minWidth: 0, width: "100%" }}>
          <Box sx={{ border: `1px solid ${border.primary}`, borderRadius: radiusTokens.md, p: { xs: 1.6, sm: spacingTokens.md ?? 2 }, mb: { xs: 2, sm: spacingTokens.md ?? 2 } }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.8 }}>
              <Typography sx={{ fontFamily: "Poppins", fontSize: 15.5, fontWeight: 800, color: fg.primary }}>Order summary</Typography>
              <Typography onClick={() => navigate("/cart")} sx={{ fontSize: 12, fontWeight: 700, color: main.primary, cursor: "pointer" }}>
                Edit cart
              </Typography>
            </Stack>

            <Stack gap={1.2} sx={{ mb: 2, minWidth: 0 }}>
              {items.map((it) => (
                <Stack key={it.id} direction="row" gap={1.2} alignItems="center" sx={{ minWidth: 0 }}>
                  <Box sx={{ width: 44, height: 44, borderRadius: radiusTokens.sm ?? 6, overflow: "hidden", flexShrink: 0, backgroundColor: bg.secondary }}>
                    {it.image && <Box component="img" src={it.image} alt={it.title} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                  </Box>
                  <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: fg.primary, lineHeight: 1.3 }} noWrap>
                      {it.title}
                    </Typography>
                    <Typography sx={{ fontSize: 11, color: fg.tertiary }} noWrap>
                      {it.sellerName ? `${it.sellerName} · ` : ""}Qty {it.qty}
                    </Typography>
                  </Stack>
                  <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary, flexShrink: 0, whiteSpace: "nowrap" }}>
                    {money(it.price * it.qty)}
                  </Typography>
                </Stack>
              ))}
            </Stack>

            {promo ? (
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ backgroundColor: `${main.primary}0f`, border: `1px solid ${main.primary}33`, borderRadius: radiusTokens.sm ?? 8, px: 1.4, py: 0.9, mb: 1.6, animation: `${pop} 0.25s ease-out both` }}>
                <Stack direction="row" alignItems="center" gap={0.6}>
                  <CheckmarkCircle24Filled style={{ fontSize: 15, color: main.primary }} />
                  <Typography sx={{ fontSize: 12, color: fg.primary, fontWeight: 600 }}>"{promo.code}" applied</Typography>
                </Stack>
                <Typography onClick={() => setPromo(null)} sx={{ fontSize: 11.5, color: fg.tertiary, cursor: "pointer" }}>
                  Remove
                </Typography>
              </Stack>
            ) : (
              <>
                <Stack direction="row" alignItems="center" gap={1} sx={{ border: `1px solid ${border.primary}`, borderRadius: radiusTokens.sm ?? 8, px: 1.4, py: 0.9, mb: promoError ? 0.6 : 1.6, minWidth: 0 }}>
                  <Tag24Regular style={{ fontSize: 16, color: fg.secondary, flexShrink: 0 }} />
                  <InputBase
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code"
                    onKeyDown={(e) => e.key === "Enter" && applyPromo()}
                    sx={{ fontSize: 12.5, flexGrow: 1, color: fg.primary, minWidth: 0 }}
                  />
                  <Typography onClick={applyPromo} sx={{ fontSize: 12.5, fontWeight: 700, color: main.primary, cursor: "pointer", flexShrink: 0 }}>
                    Apply
                  </Typography>
                </Stack>
                {promoError && <Typography sx={{ fontSize: 11.5, color: "#d64545", mb: 1.6 }}>{promoError}</Typography>}
              </>
            )}

            <Stack gap={1.1} sx={{ mb: 1.6 }}>
              <Row label={`Subtotal (${itemCount} item${itemCount === 1 ? "" : "s"})`} value={money(subtotal)} fg={fg} />
              {discount > 0 && <Row label="Discount" value={`− ${money(discount)}`} fg={fg} accent={main.primary} />}
              <Row
                label={
                  <Stack direction="row" alignItems="center" gap={0.4}>
                    <span>Shipping</span>
                    <Info24Regular style={{ fontSize: 13, color: fg.tertiary }} />
                  </Stack>
                }
                value={shippingFee == null ? "Calculated at checkout" : shippingFee > 0 ? money(shippingFee) : "Free"}
                fg={fg}
                accent={shippingFee === 0 ? main.primary : undefined}
              />
            </Stack>

            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ pt: 1.6, borderTop: `1px solid ${border.primary}`, mb: 2 }}>
              <Typography sx={{ fontFamily: "Poppins", fontSize: 15, fontWeight: 800, color: fg.primary }}>Total due</Typography>
              <Typography sx={{ fontFamily: "Poppins", fontSize: { xs: 17, sm: 19 }, fontWeight: 800, color: fg.primary }}>{money(total)}</Typography>
            </Stack>

            <Stack direction="row" alignItems="flex-start" gap={1} onClick={() => setAgreed(!agreed)} sx={{ mb: 1.8, cursor: "pointer" }}>
              <Box sx={{ width: 17, height: 17, borderRadius: 4, border: `1.5px solid ${agreed ? main.primary : border.primary}`, backgroundColor: agreed ? main.primary : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, mt: "1px" }}>
                {agreed && <Typography sx={{ fontSize: 11, color: "#fff", lineHeight: 1 }}>✓</Typography>}
              </Box>
              <Typography sx={{ fontSize: 12, color: fg.secondary, lineHeight: 1.5 }}>
                I agree to TETYHUB's Terms of Service and cancellation policy for this booking.
              </Typography>
            </Stack>

            <Box
              onClick={handlePlaceOrder}
              sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0.9, backgroundColor: canPlaceOrder ? main.primary : border.primary, color: "#fff", borderRadius: radiusTokens.md, py: 1.4, minHeight: 48, cursor: canPlaceOrder ? "pointer" : "not-allowed", fontFamily: "Poppins", fontWeight: 700, fontSize: { xs: 13.5, sm: 14.5 }, textAlign: "center", opacity: placing ? 0.75 : 1, transition: "transform 0.15s ease, opacity 0.15s ease", "&:hover": canPlaceOrder ? { transform: "translateY(-1px)" } : undefined }}
            >
              <LockClosed24Regular style={{ fontSize: 17, flexShrink: 0 }} />
              <Box component="span" sx={{ wordBreak: "break-word" }}>
                {placing ? "Placing order..." : `Confirm order · ${money(total)}`}
              </Box>
            </Box>

            <Typography sx={{ fontSize: 11.5, color: fg.tertiary, textAlign: "center", mt: 1.4 }}>
              {canPlaceOrder ? "Free cancellation up to 48 hours before your booking." : "Complete the steps above to proceed."}
            </Typography>
          </Box>

          <Box sx={{ border: `1px solid ${border.primary}`, borderRadius: radiusTokens.md, p: { xs: 1.6, sm: spacingTokens.md ?? 2 } }}>
            <Stack gap={1.1}>
              {[
                [ShieldCheckmark24Regular, "Buyer protection on every order"],
                [LockClosed24Regular, "Encrypted, PCI-compliant checkout"],
              ].map(([Icon, label]) => (
                <Stack key={label} direction="row" gap={1} alignItems="center">
                  <Box sx={{ width: 28, height: 28, borderRadius: "50%", backgroundColor: `${main.primary}16`, color: main.primary, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon style={{ fontSize: 14 }} />
                  </Box>
                  <Typography sx={{ fontSize: 12, color: fg.secondary }}>{label}</Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function StepShell({ number, title, complete, editing, onChangeClick, hideChange, disabled, children, border, fg, main }) {
  return (
    <Box sx={{ border: `1px solid ${border.primary}`, borderRadius: radiusTokens.md, p: { xs: 1.6, sm: spacingTokens.md ?? 2 }, opacity: disabled ? 0.55 : 1, animation: `${fadeUp} 0.3s ease-out both` }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: editing || !complete ? 1.8 : 0.6, flexWrap: "wrap", gap: 0.8, minWidth: 0 }}>
        <Stack direction="row" alignItems="center" gap={1} sx={{ minWidth: 0 }}>
          <Box sx={{ width: 26, height: 26, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, backgroundColor: complete ? main.primary : "transparent", color: complete ? "#fff" : fg.tertiary, border: `1.5px solid ${complete ? main.primary : border.primary}`, fontSize: 12, fontWeight: 700 }}>
            {complete && !editing ? "✓" : number}
          </Box>
          <Typography sx={{ fontFamily: "Poppins", fontSize: { xs: 12.5, sm: 14 }, fontWeight: 700, color: fg.primary, lineHeight: 1.3 }}>
            {title.toUpperCase()}
          </Typography>
        </Stack>
        {complete && !editing && !hideChange && (
          <Stack direction="row" alignItems="center" gap={0.4} onClick={onChangeClick} sx={{ cursor: "pointer", flexShrink: 0 }}>
            <Edit24Regular style={{ fontSize: 14, color: main.primary }} />
            <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: main.primary }}>Change</Typography>
          </Stack>
        )}
      </Stack>
      {children}
    </Box>
  );
}

function InlineNote({ children, bg, fg }) {
  return (
    <Box sx={{ mt: 1.6, backgroundColor: bg.secondary, borderRadius: radiusTokens.sm ?? 8, p: 1.6, animation: `${fadeUp} 0.3s ease-out both` }}>
      <Typography sx={{ fontSize: 12.5, color: fg.secondary, lineHeight: 1.6 }}>{children}</Typography>
    </Box>
  );
}

function Field({ label, value, onChange, placeholder, icon: Icon, full, border, fg }) {
  return (
    <Stack sx={{ flex: full ? "1 1 100%" : "1 1 0%", minWidth: 0 }} gap={0.6}>
      <Typography sx={{ fontSize: 12, fontWeight: 600, color: fg.secondary }}>{label}</Typography>
      <Stack direction="row" alignItems="center" gap={0.9} sx={{ border: `1px solid ${border.primary}`, borderRadius: radiusTokens.sm ?? 8, px: 1.4, py: 1, minHeight: 44 }}>
        {Icon && <Icon style={{ fontSize: 15, color: fg.tertiary, flexShrink: 0 }} />}
        <InputBase value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} sx={{ fontSize: 13, flexGrow: 1, color: fg.primary, minWidth: 0 }} />
      </Stack>
    </Stack>
  );
}

// Fixed: `label` used to render inside a <Typography> (a <p>), but a Stack
// (a <div>) was passed in for the "Shipping" row — a <div> can't legally sit
// inside a <p>, which is exactly the hydration warning you saw. Rendering
// the label in a plain <Box> (a <div>) instead fixes it for both plain
// string labels and label nodes that contain other elements.
function Row({ label, value, fg, accent }) {
  return (
    <Stack direction="row" alignItems="flex-start" justifyContent="space-between" gap={1}>
      <Box sx={{ fontSize: 13, color: fg.secondary }}>{label}</Box>
      <Typography sx={{ fontSize: 13, fontWeight: 700, color: accent ?? fg.primary, flexShrink: 0, whiteSpace: "nowrap" }}>
        {value}
      </Typography>
    </Stack>
  );
}