// @ts-nocheck

import { Box, CircularProgress } from "@mui/material";
import { AdSlot } from "@/components/ads";
import { Container } from "@/components/brand";

import { useCartPage } from "./useCartPage";
import YouReSaving from "./YouReSaving";
import Cart from "./Cart";
import YourCartIs from "./YourCartIs";
import WeCouldnT from "./WeCouldnT";

export default function CartPage() {
  const { applyPromo, bg, border, discount, fg, goToCheckout, grouped, hasLoaded, itemCount, items, loadCart, loadError, loading, main, moveToCart, moveToSaved, navigate, pendingId, promo, promoError, promoInput, removeItem, removeSaved, saved, savingsTotal, setHasLoaded, setPromoInput, setQty, shippingFee, subtotal, total } = useCartPage();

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
      <WeCouldnT bg={bg} fg={fg} loadCart={loadCart} loadError={loadError} main={main} setHasLoaded={setHasLoaded} />
    );
  }

  // ---------------- EMPTY STATE ----------------
  if (items.length === 0) {
    return (
      <YourCartIs bg={bg} fg={fg} main={main} navigate={navigate} />
    );
  }

  // ---------------- MAIN CART ----------------
  return (
    <Box sx={{ backgroundColor: bg.primary }}>
      <Cart fg={fg} itemCount={itemCount} />

      <YouReSaving applyPromo={applyPromo} bg={bg} border={border} discount={discount} fg={fg} goToCheckout={goToCheckout} grouped={grouped} itemCount={itemCount} loading={loading} main={main} moveToCart={moveToCart} moveToSaved={moveToSaved} pendingId={pendingId} promo={promo} promoError={promoError} promoInput={promoInput} removeItem={removeItem} removeSaved={removeSaved} saved={saved} savingsTotal={savingsTotal} setPromoInput={setPromoInput} setQty={setQty} shippingFee={shippingFee} subtotal={subtotal} total={total} />
      <Container sx={{ maxWidth: 1400, pb: 6 }}><AdSlot placement="cart-banner" /></Container>
    </Box>
  );
}
