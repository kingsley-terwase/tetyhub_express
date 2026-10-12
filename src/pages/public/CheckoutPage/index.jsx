// @ts-nocheck

import { Box, CircularProgress, Typography } from "@mui/material";
import { typefaces, spacingTokens } from "@/lib/theme";

import { useCheckoutPage } from "./useCheckoutPage";
import SaveContinue from "./SaveContinue";
import YourCartIs from "./YourCartIs";
import WeCouldnT from "./WeCouldnT";

export default function CheckoutPage() {
  const { agreed, applyPromo, bg, border, canPlaceOrder, card, contact, contactComplete, contactSaved, discount, editingContact, editingSchedule, fetchCart, fetchCheckoutPreview, fg, handlePlaceOrder, hasLoaded, itemCount, items, loadError, main, navigate, payment, placing, promo, promoError, promoInput, saveContact, saveSchedule, schedule, scheduleComplete, scheduleSaved, setAgreed, setCard, setContact, setEditingContact, setEditingSchedule, setHasLoaded, setLoadError, setPayment, setPromo, setPromoInput, setSchedule, shippingFee, subtotal, total } = useCheckoutPage();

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
      <WeCouldnT bg={bg} fetchCart={fetchCart} fetchCheckoutPreview={fetchCheckoutPreview} fg={fg} loadError={loadError} main={main} setHasLoaded={setHasLoaded} setLoadError={setLoadError} />
    );
  }

  // ---------------- EMPTY CART ----------------
  if (items.length === 0) {
    return (
      <YourCartIs bg={bg} fg={fg} main={main} navigate={navigate} />
    );
  }

  // ---------------- MAIN CHECKOUT ----------------
  return (
    <Box sx={{ backgroundColor: bg.primary, width: "100%", overflowX: "hidden" }}>
      <Box sx={{ px: { xs: 2, sm: 3, md: spacingTokens.xl }, pt: { xs: 2, sm: 3, md: spacingTokens.lg }, pb: { xs: 1, sm: 1.5, md: 2 }, maxWidth: 1200, mx: "auto" }}>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: { xs: 20, sm: 24, md: 30 }, color: fg.primary }}>
          Checkout
        </Typography>
      </Box>

      <SaveContinue agreed={agreed} applyPromo={applyPromo} bg={bg} border={border} canPlaceOrder={canPlaceOrder} card={card} contact={contact} contactComplete={contactComplete} contactSaved={contactSaved} discount={discount} editingContact={editingContact} editingSchedule={editingSchedule} fg={fg} handlePlaceOrder={handlePlaceOrder} itemCount={itemCount} items={items} main={main} navigate={navigate} payment={payment} placing={placing} promo={promo} promoError={promoError} promoInput={promoInput} saveContact={saveContact} saveSchedule={saveSchedule} schedule={schedule} scheduleComplete={scheduleComplete} scheduleSaved={scheduleSaved} setAgreed={setAgreed} setCard={setCard} setContact={setContact} setEditingContact={setEditingContact} setEditingSchedule={setEditingSchedule} setPayment={setPayment} setPromo={setPromo} setPromoInput={setPromoInput} setSchedule={setSchedule} shippingFee={shippingFee} subtotal={subtotal} total={total} />
    </Box>
  );
}
