// @ts-nocheck
import { Box } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

import RightOrderSummary from "./RightOrderSummary";
import LeftSteps from "./LeftSteps";

export default function SaveContinue({ agreed, applyPromo, bg, border, canPlaceOrder, card, contact, contactComplete, contactSaved, discount, editingContact, editingSchedule, fg, handlePlaceOrder, itemCount, items, main, navigate, payment, placing, promo, promoError, promoInput, saveContact, saveSchedule, schedule, scheduleComplete, scheduleSaved, setAgreed, setCard, setContact, setEditingContact, setEditingSchedule, setPayment, setPromo, setPromoInput, setSchedule, shippingFee, subtotal, total }) {
  return (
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
      <LeftSteps bg={bg} border={border} card={card} contact={contact} contactComplete={contactComplete} contactSaved={contactSaved} editingContact={editingContact} editingSchedule={editingSchedule} fg={fg} main={main} payment={payment} saveContact={saveContact} saveSchedule={saveSchedule} schedule={schedule} scheduleComplete={scheduleComplete} scheduleSaved={scheduleSaved} setCard={setCard} setContact={setContact} setEditingContact={setEditingContact} setEditingSchedule={setEditingSchedule} setPayment={setPayment} setSchedule={setSchedule} />
    
      {/* ---------------- RIGHT: order summary ---------------- */}
      <RightOrderSummary agreed={agreed} applyPromo={applyPromo} bg={bg} border={border} canPlaceOrder={canPlaceOrder} discount={discount} fg={fg} handlePlaceOrder={handlePlaceOrder} itemCount={itemCount} items={items} main={main} navigate={navigate} placing={placing} promo={promo} promoError={promoError} promoInput={promoInput} setAgreed={setAgreed} setPromo={setPromo} setPromoInput={setPromoInput} shippingFee={shippingFee} subtotal={subtotal} total={total} />
    </Box>
  );
}
