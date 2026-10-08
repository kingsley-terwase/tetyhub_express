// @ts-nocheck
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { keyframes } from "@emotion/react";
import { Box, Stack, Typography, InputBase, CircularProgress } from "@mui/material";
import {
  Delete24Regular,
  Heart24Regular,
  LockClosed24Regular,
  ShieldCheckmark24Regular,
  ArrowRight24Regular,
  Tag24Regular,
  CheckmarkCircle24Filled,
  Info24Regular,
  ShoppingBagRegular,
} from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { spacingTokens, radiusTokens } from "@/lib/theme";
import { useCart } from "@/Hooks/cart";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pop = keyframes`
  0% { transform: scale(0.9); opacity: 0.4; }
  100% { transform: scale(1); opacity: 1; }
`;

// Client-side only. The API returns `coupon: null`, so a coupon endpoint may
// exist on the backend; if it does, replace this with a real call.
const PROMO_CODES = {
  WELCOME10: 0.1,
  TETY5: 0.05,
};

// Change this if the backend returns prices in another currency (e.g. "$").
const CURRENCY = "₦";

const money = (n) =>
  `${CURRENCY}${Number(n || 0).toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------
// Normalization layer, matched to the real GET /cart/items payload:
// result -> { cart_id, user_id, items[], total: "2500.00", item_count: "1" }
// items[] -> { id, product_id, variant_id, product_name, thumbnail,
//              price, quantity, subtotal }
// (`stock` and `free_shipping` only appear on other endpoints, so they fall
// back to safe defaults here.) Numbers can arrive as strings, so everything
// goes through Number().
// ---------------------------------------------------------------------------
function normalizeItem(raw) {
  return {
    id: raw.id ?? raw.cart_item_id ?? raw._id,
    productId: raw.product_id ?? raw.productId,
    variantId: raw.variant_id ?? raw.variantId ?? null,
    sellerId: raw.seller_id ?? raw.seller?.id ?? raw.vendor?.id ?? raw.vendor_id ?? "unknown",
    sellerName: raw.seller_name ?? raw.seller?.name ?? raw.vendor?.name ?? "Seller",
    sellerVerified:
      raw.seller_verified ?? raw.seller?.verified ?? raw.vendor?.verified ?? false,
    title: raw.product_name ?? raw.title ?? raw.name ?? "Item",
    variant: raw.variant_label ?? raw.variant_name ?? raw.option_label ?? "",
    image: raw.thumbnail ?? raw.image ?? raw.photo ?? "",
    price: Number(raw.price ?? raw.unit_price ?? raw.sale_price ?? 0),
    originalPrice:
      raw.original_price != null || raw.compare_at_price != null
        ? Number(raw.original_price ?? raw.compare_at_price)
        : null,
    qty: Number(raw.quantity ?? raw.qty ?? 1),
    stock: Number(raw.stock ?? raw.available_stock ?? raw.max_quantity ?? 99),
    freeShipping: Boolean(raw.free_shipping),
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
  // /cart/items has no shipping info; null means "not known yet".
  const shippingFee = cart.shipping_fee != null ? Number(cart.shipping_fee) : null;
  const total = Number(cart.total ?? subtotal - discount + (shippingFee ?? 0));
  return { items, subtotal, discount, shippingFee, total };
}

export default function CartPage() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();

  const {
    cart,
    loading,
    addToCart,
    updateCartItem,
    removeFromCart,
    fetchCart,
  } = useCart();

  // "Saved for later" has no backing endpoint, so it's client-only state:
  // saving removes the item from the server cart and holds it here; moving it
  // back calls addToCart again. It won't survive a refresh.
  const [saved, setSaved] = useState([]);
  const [pendingId, setPendingId] = useState(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [loadError, setLoadError] = useState("");

  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState(null); // { code, rate }
  const [promoError, setPromoError] = useState("");

  // Re-fetch the cart quietly (no error toast) after any change.
  const refresh = () => fetchCart({ silent: true });

  // Initial load, with one automatic retry in case the first request fails
  // (e.g. before the auth token is attached).
  const loadCart = async () => {
    setLoadError("");
    let res = await fetchCart({ silent: true });
    if (!res?.success) {
      await sleep(700);
      res = await fetchCart({ silent: true });
    }
    if (!res?.success) {
      setLoadError(res?.message || "We couldn't load your cart. Please try again.");
    }
    setHasLoaded(true);
  };

  useEffect(() => {
    loadCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const {
    items,
    subtotal,
    discount: serverDiscount,
    shippingFee,
    total: serverTotal,
  } = useMemo(() => normalizeCart(cart), [cart]);

  const setQty = async (item, delta) => {
    const newQty = Math.max(1, Math.min(item.stock, item.qty + delta));
    if (newQty === item.qty) return;
    setPendingId(item.id);
    const res = await updateCartItem(item.productId, newQty, item.variantId);
    if (res?.success) await refresh();
    setPendingId(null);
  };

  const removeItem = async (item) => {
    setPendingId(item.id);
    const res = await removeFromCart(item.id);
    if (res?.success) await refresh();
    setPendingId(null);
  };

  const moveToSaved = async (item) => {
    setPendingId(item.id);
    const res = await removeFromCart(item.id);
    if (res?.success) {
      setSaved((prev) => [...prev, item]);
      await refresh();
    }
    setPendingId(null);
  };

  const moveToCart = async (item) => {
    setPendingId(item.id);
    const res = await addToCart(item.productId, item.qty || 1, item.variantId);
    if (res?.success) {
      setSaved((prev) => prev.filter((x) => x.id !== item.id));
      await refresh();
    }
    setPendingId(null);
  };

  const removeSaved = (id) => setSaved((prev) => prev.filter((x) => x.id !== id));

  const grouped = useMemo(() => {
    const map = new Map();
    items.forEach((it) => {
      if (!map.has(it.sellerId)) {
        map.set(it.sellerId, {
          sellerId: it.sellerId,
          sellerName: it.sellerName,
          sellerVerified: it.sellerVerified,
          rows: [],
        });
      }
      map.get(it.sellerId).rows.push(it);
    });
    return [...map.values()];
  }, [items]);

  const savingsTotal = useMemo(
    () =>
      items.reduce(
        (sum, it) =>
          sum + (it.originalPrice && it.originalPrice > it.price
            ? (it.originalPrice - it.price) * it.qty
            : 0),
        0,
      ),
    [items],
  );

  // Server totals first; local promo discount layered on top.
  const promoDiscount = promo ? Math.round(subtotal * promo.rate * 100) / 100 : 0;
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

  // The checkout page loads its own preview, so we just navigate.
  const goToCheckout = () => {
    if (loading) return;
    navigate("/checkout");
  };

  // ---------------- INITIAL LOAD ----------------
  if (!hasLoaded) {
    return (
      <Box
        sx={{
          backgroundColor: bg.primary,
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress sx={{ color: main.primary }} />
      </Box>
    );
  }

  // ---------------- LOAD ERROR (not the same as an empty cart) ----------------
  if (loadError && items.length === 0) {
    return (
      <Box
        sx={{
          backgroundColor: bg.primary,
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: spacingTokens.md,
        }}
      >
        <Stack alignItems="center" textAlign="center" gap={1.5} sx={{ maxWidth: 380 }}>
          <Typography
            sx={{ fontFamily: "Syne", fontWeight: 700, fontSize: 20, color: fg.primary }}
          >
            We couldn't load your cart
          </Typography>
          <Typography sx={{ fontSize: 14, color: fg.secondary, lineHeight: 1.6 }}>
            {loadError}
          </Typography>
          <Box
            onClick={async () => {
              setHasLoaded(false);
              await loadCart();
            }}
            sx={{
              mt: 1,
              backgroundColor: main.primary,
              color: "#fff",
              borderRadius: radiusTokens.md,
              px: 3,
              py: 1.2,
              cursor: "pointer",
              fontFamily: "Poppins",
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            Try again
          </Box>
        </Stack>
      </Box>
    );
  }

  // ---------------- EMPTY STATE ----------------
  if (items.length === 0) {
    return (
      <Box
        sx={{
          backgroundColor: bg.primary,
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: spacingTokens.md,
        }}
      >
        <Stack alignItems="center" textAlign="center" gap={1.5} sx={{ maxWidth: 380 }}>
          <Box
            sx={{
              width: 84,
              height: 84,
              borderRadius: "50%",
              backgroundColor: `${main.primary}14`,
              color: main.primary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 1,
            }}
          >
            <ShoppingBagRegular style={{ fontSize: 36 }} />
          </Box>
          <Typography
            sx={{ fontFamily: "Syne", fontWeight: 700, fontSize: 22, color: fg.primary }}
          >
            Your cart is empty
          </Typography>
          <Typography sx={{ fontSize: 14, color: fg.secondary, lineHeight: 1.6 }}>
            Nothing here yet. Browse verified providers and add a service or
            product to get started.
          </Typography>
          <Box
            onClick={() => navigate("/products")}
            sx={{
              mt: 1,
              display: "inline-flex",
              alignItems: "center",
              gap: 0.8,
              backgroundColor: main.primary,
              color: "#fff",
              borderRadius: radiusTokens.md,
              px: 3,
              py: 1.2,
              cursor: "pointer",
              fontFamily: "Poppins",
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            Browse products
            <ArrowRight24Regular style={{ fontSize: 18 }} />
          </Box>
        </Stack>
      </Box>
    );
  }

  // ---------------- MAIN CART ----------------
  return (
    <Box sx={{ backgroundColor: bg.primary }}>
      <Box
        sx={{
          px: { xs: spacingTokens.md, md: spacingTokens.xl },
          pt: { xs: 3, md: 4.5 },
          pb: 1,
          maxWidth: 1240,
          mx: "auto",
        }}
      >
        <Stack direction="row" alignItems="baseline" gap={1.2} flexWrap="wrap">
          <Typography
            sx={{
              fontFamily: "Syne",
              fontWeight: 700,
              fontSize: { xs: 24, md: 30 },
              color: fg.primary,
            }}
          >
            cart
          </Typography>
          <Typography sx={{ fontSize: 14, color: fg.secondary }}>
            {itemCount} item{itemCount === 1 ? "" : "s"}
          </Typography>
        </Stack>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "7.2fr 4.8fr" },
          gap: spacingTokens.xl,
          px: { xs: spacingTokens.md, md: spacingTokens.xl },
          py: { xs: 2, md: 3 },
          maxWidth: 1240,
          mx: "auto",
        }}
      >
        {/* ---------------- LEFT: cart items ---------------- */}
        <Box sx={{ minWidth: 0 }}>
          {savingsTotal > 0 && (
            <Stack
              direction="row"
              alignItems="center"
              gap={1}
              sx={{
                backgroundColor: `${main.primary}0f`,
                border: `1px solid ${main.primary}33`,
                borderRadius: radiusTokens.md,
                px: 2,
                py: 1.2,
                mb: 2.5,
              }}
            >
              <CheckmarkCircle24Filled style={{ fontSize: 18, color: main.primary }} />
              <Typography sx={{ fontSize: 13, color: fg.primary }}>
                You're saving <b>{money(savingsTotal)}</b> on this order.
              </Typography>
            </Stack>
          )}

          {grouped.map((group) => (
            <Box
              key={group.sellerId}
              sx={{
                mb: 3,
                border: `1px solid ${border.primary}`,
                borderRadius: radiusTokens.md,
                overflow: "hidden",
                animation: `${fadeUp} 0.4s ease-out both`,
              }}
            >
              {/* seller header (only when the API actually provides a seller) */}
              {group.sellerId !== "unknown" && (
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{
                    px: 2,
                    py: 1.4,
                    backgroundColor: bg.secondary,
                    borderBottom: `1px solid ${border.primary}`,
                  }}
                >
                  <Stack direction="row" alignItems="center" gap={0.8}>
                    <Box
                      sx={{
                        width: 26,
                        height: 26,
                        borderRadius: "50%",
                        backgroundColor: main.primary,
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 12,
                        fontWeight: 700,
                        fontFamily: "Poppins",
                      }}
                    >
                      {group.sellerName.charAt(0)}
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontSize: 13.5,
                        fontWeight: 700,
                        color: fg.primary,
                      }}
                    >
                      {group.sellerName}
                    </Typography>
                    {group.sellerVerified && (
                      <ShieldCheckmark24Regular
                        style={{ fontSize: 15, color: main.primary }}
                      />
                    )}
                  </Stack>
                  <Typography sx={{ fontSize: 12, color: fg.tertiary }}>
                    {group.rows.length} item{group.rows.length === 1 ? "" : "s"}
                  </Typography>
                </Stack>
              )}

              {/* item rows */}
              {group.rows.map((it, idx) => {
                const isPending = pendingId === it.id;
                return (
                  <Stack
                    key={it.id}
                    direction={{ xs: "column", sm: "row" }}
                    gap={1.5}
                    sx={{
                      px: 2,
                      py: 2,
                      opacity: isPending ? 0.6 : 1,
                      pointerEvents: isPending ? "none" : "auto",
                      transition: "opacity 0.15s ease",
                      borderBottom:
                        idx < group.rows.length - 1 ? `1px solid ${border.primary}` : "none",
                    }}
                  >
                    <Box
                      sx={{
                        width: { xs: "100%", sm: 88 },
                        height: { xs: 140, sm: 88 },
                        borderRadius: radiusTokens.sm ?? 8,
                        overflow: "hidden",
                        flexShrink: 0,
                        backgroundColor: bg.secondary,
                      }}
                    >
                      {it.image && (
                        <Box
                          component="img"
                          src={it.image}
                          alt={it.title}
                          sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      )}
                    </Box>

                    <Stack sx={{ flexGrow: 1, minWidth: 0 }} gap={0.4}>
                      <Typography
                        sx={{
                          fontFamily: "Poppins",
                          fontSize: 14,
                          fontWeight: 700,
                          color: fg.primary,
                          lineHeight: 1.35,
                        }}
                      >
                        {it.title}
                      </Typography>
                      {it.variant && (
                        <Typography sx={{ fontSize: 12, color: fg.tertiary }}>
                          {it.variant}
                        </Typography>
                      )}
                      {it.freeShipping && (
                        <Typography
                          sx={{ fontSize: 12, color: main.primary, fontWeight: 600 }}
                        >
                          Free shipping
                        </Typography>
                      )}

                      <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                        flexWrap="wrap"
                        gap={1}
                        sx={{ mt: 1 }}
                      >
                        {/* qty stepper */}
                        <Stack
                          direction="row"
                          alignItems="center"
                          sx={{
                            border: `1px solid ${border.primary}`,
                            borderRadius: radiusTokens.sm ?? 8,
                            overflow: "hidden",
                          }}
                        >
                          <Box
                            onClick={() => setQty(it, -1)}
                            sx={{
                              width: 28,
                              height: 28,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                              fontSize: 16,
                              color: fg.secondary,
                              userSelect: "none",
                            }}
                          >
                            −
                          </Box>
                          <Typography
                            sx={{
                              width: 30,
                              textAlign: "center",
                              fontSize: 13,
                              fontWeight: 700,
                              color: fg.primary,
                            }}
                          >
                            {it.qty}
                          </Typography>
                          <Box
                            onClick={() => setQty(it, 1)}
                            sx={{
                              width: 28,
                              height: 28,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                              fontSize: 16,
                              color: fg.secondary,
                              userSelect: "none",
                            }}
                          >
                            +
                          </Box>
                        </Stack>

                        {/* actions */}
                        <Stack direction="row" alignItems="center" gap={1.5}>
                          <Stack
                            direction="row"
                            alignItems="center"
                            gap={0.4}
                            onClick={() => moveToSaved(it)}
                            sx={{ cursor: "pointer" }}
                          >
                            <Heart24Regular style={{ fontSize: 15, color: fg.tertiary }} />
                            <Typography sx={{ fontSize: 12, color: fg.tertiary }}>
                              Save for later
                            </Typography>
                          </Stack>
                          <Delete24Regular
                            onClick={() => removeItem(it)}
                            style={{ fontSize: 17, color: fg.tertiary, cursor: "pointer" }}
                          />
                        </Stack>

                        {/* price */}
                        <Stack alignItems="flex-end" sx={{ ml: "auto" }}>
                          {it.originalPrice && it.originalPrice > it.price && (
                            <Typography
                              sx={{
                                fontSize: 11.5,
                                color: fg.tertiary,
                                textDecoration: "line-through",
                              }}
                            >
                              {money(it.originalPrice * it.qty)}
                            </Typography>
                          )}
                          <Typography
                            sx={{
                              fontFamily: "Poppins",
                              fontSize: 14.5,
                              fontWeight: 800,
                              color: fg.primary,
                            }}
                          >
                            {money(it.price * it.qty)}
                          </Typography>
                        </Stack>
                      </Stack>
                    </Stack>
                  </Stack>
                );
              })}
            </Box>
          ))}

          {/* saved for later */}
          {saved.length > 0 && (
            <Box sx={{ mt: 4 }}>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: 15,
                  fontWeight: 700,
                  color: fg.primary,
                  mb: 1.5,
                }}
              >
                Saved for later ({saved.length})
              </Typography>
              <Stack gap={1.2}>
                {saved.map((it) => {
                  const isPending = pendingId === it.id;
                  return (
                    <Stack
                      key={it.id}
                      direction="row"
                      gap={1.5}
                      alignItems="center"
                      sx={{
                        border: `1px solid ${border.primary}`,
                        borderRadius: radiusTokens.md,
                        p: 1.4,
                        opacity: isPending ? 0.6 : 1,
                        pointerEvents: isPending ? "none" : "auto",
                      }}
                    >
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: radiusTokens.sm ?? 8,
                          overflow: "hidden",
                          flexShrink: 0,
                          backgroundColor: bg.secondary,
                        }}
                      >
                        {it.image && (
                          <Box
                            component="img"
                            src={it.image}
                            alt={it.title}
                            sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                        )}
                      </Box>
                      <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
                        <Typography
                          sx={{
                            fontSize: 13,
                            fontWeight: 600,
                            color: fg.primary,
                            lineHeight: 1.3,
                          }}
                        >
                          {it.title}
                        </Typography>
                        <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>
                          {money(it.price)}
                        </Typography>
                      </Stack>
                      <Stack
                        direction="row"
                        gap={1.2}
                        alignItems="center"
                        sx={{ flexShrink: 0 }}
                      >
                        <Typography
                          onClick={() => moveToCart(it)}
                          sx={{
                            fontSize: 12.5,
                            fontWeight: 700,
                            color: main.primary,
                            cursor: "pointer",
                          }}
                        >
                          Move to cart
                        </Typography>
                        <Delete24Regular
                          onClick={() => removeSaved(it.id)}
                          style={{ fontSize: 16, color: fg.tertiary, cursor: "pointer" }}
                        />
                      </Stack>
                    </Stack>
                  );
                })}
              </Stack>
            </Box>
          )}
        </Box>

        {/* ---------------- RIGHT: order summary ---------------- */}
        <Box
          sx={{
            position: { xs: "static", md: "sticky" },
            top: spacingTokens.lg,
            alignSelf: "flex-start",
          }}
        >
          <Box
            sx={{
              border: `1px solid ${border.primary}`,
              borderRadius: radiusTokens.md,
              p: spacingTokens.md,
              mb: spacingTokens.md,
            }}
          >
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: 15.5,
                fontWeight: 800,
                color: fg.primary,
                mb: 2,
              }}
            >
              Order summary
            </Typography>

            {/* promo code */}
            <Stack
              direction="row"
              alignItems="center"
              gap={1}
              sx={{
                border: `1px solid ${border.primary}`,
                borderRadius: radiusTokens.sm ?? 8,
                px: 1.4,
                py: 0.9,
                mb: promoError ? 0.6 : 1.6,
              }}
            >
              <Tag24Regular style={{ fontSize: 16, color: fg.secondary }} />
              <InputBase
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code"
                sx={{ fontSize: 12.5, flexGrow: 1, color: fg.primary }}
                onKeyDown={(e) => e.key === "Enter" && applyPromo()}
              />
              <Typography
                onClick={applyPromo}
                sx={{
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: main.primary,
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                Apply
              </Typography>
            </Stack>
            {promoError && (
              <Typography sx={{ fontSize: 11.5, color: "#d64545", mb: 1.6 }}>
                {promoError}
              </Typography>
            )}
            {promo && (
              <Stack
                direction="row"
                alignItems="center"
                gap={0.6}
                sx={{ mb: 1.6, animation: `${pop} 0.25s ease-out both` }}
              >
                <CheckmarkCircle24Filled style={{ fontSize: 15, color: main.primary }} />
                <Typography sx={{ fontSize: 12, color: main.primary, fontWeight: 600 }}>
                  "{promo.code}" applied — {Math.round(promo.rate * 100)}% off
                </Typography>
              </Stack>
            )}

            <Stack gap={1.1} sx={{ mb: 1.6 }}>
              <Row
                label={`Subtotal (${itemCount} item${itemCount === 1 ? "" : "s"})`}
                value={money(subtotal)}
                fg={fg}
              />
              {discount > 0 && (
                <Row
                  label="Discount"
                  value={`− ${money(discount)}`}
                  fg={fg}
                  accent={main.primary}
                />
              )}
              <Row
                label={
                  <Stack direction="row" alignItems="center" gap={0.4}>
                    Shipping <Info24Regular style={{ fontSize: 13, color: fg.tertiary }} />
                  </Stack>
                }
                value={
                  shippingFee == null
                    ? "Calculated at checkout"
                    : shippingFee > 0
                      ? money(shippingFee)
                      : "Free"
                }
                fg={fg}
                accent={shippingFee === 0 ? main.primary : undefined}
              />
            </Stack>

            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              sx={{ pt: 1.6, borderTop: `1px solid ${border.primary}`, mb: 2 }}
            >
              <Typography
                sx={{ fontFamily: "Poppins", fontSize: 15, fontWeight: 800, color: fg.primary }}
              >
                Total
              </Typography>
              <Typography
                sx={{ fontFamily: "Poppins", fontSize: 19, fontWeight: 800, color: fg.primary }}
              >
                {money(total)}
              </Typography>
            </Stack>

            <Box
              onClick={goToCheckout}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.9,
                backgroundColor: main.primary,
                color: "#fff",
                borderRadius: radiusTokens.md,
                py: 1.4,
                cursor: loading ? "default" : "pointer",
                opacity: loading ? 0.7 : 1,
                fontFamily: "Poppins",
                fontWeight: 700,
                fontSize: 14.5,
                transition: "transform 0.15s ease",
                "&:hover": loading ? {} : { transform: "translateY(-1px)" },
              }}
            >
              {loading ? (
                <CircularProgress size={16} sx={{ color: "#fff" }} />
              ) : (
                <LockClosed24Regular style={{ fontSize: 17 }} />
              )}
              Proceed to checkout
              {!loading && <ArrowRight24Regular style={{ fontSize: 17 }} />}
            </Box>

            <Typography
              sx={{ fontSize: 11.5, color: fg.tertiary, textAlign: "center", mt: 1.4 }}
            >
              Payments are held securely until your booking is confirmed complete.
            </Typography>
          </Box>

          {/* trust strip */}
          <Box
            sx={{
              border: `1px solid ${border.primary}`,
              borderRadius: radiusTokens.md,
              p: spacingTokens.md,
              mb: spacingTokens.md,
            }}
          >
            <Stack gap={1.1}>
              {[
                [ShieldCheckmark24Regular, "Buyer protection on every order"],
                [LockClosed24Regular, "Encrypted, PCI-compliant checkout"],
              ].map(([Icon, label]) => (
                <Stack key={label} direction="row" gap={1} alignItems="center">
                  <Box
                    sx={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      backgroundColor: `${main.primary}16`,
                      color: main.primary,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon style={{ fontSize: 14 }} />
                  </Box>
                  <Typography sx={{ fontSize: 12, color: fg.secondary }}>{label}</Typography>
                </Stack>
              ))}
            </Stack>
            <Stack direction="row" gap={0.8} sx={{ mt: 1.6, flexWrap: "wrap" }}>
              {["Card", "Bank Transfer", "Verve", "USSD"].map((method) => (
                <Box
                  key={method}
                  sx={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: fg.secondary,
                    border: `1px solid ${border.primary}`,
                    borderRadius: radiusTokens.sm ?? 6,
                    px: 1,
                    py: 0.4,
                  }}
                >
                  {method}
                </Box>
              ))}
            </Stack>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function Row({ label, value, fg, accent }) {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between">
      <Typography sx={{ fontSize: 13, color: fg.secondary }}>{label}</Typography>
      <Typography sx={{ fontSize: 13, fontWeight: 700, color: accent ?? fg.primary }}>
        {value}
      </Typography>
    </Stack>
  );
}