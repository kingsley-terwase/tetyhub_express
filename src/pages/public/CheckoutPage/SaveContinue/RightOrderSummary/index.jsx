// @ts-nocheck
import { Box, Stack, Typography, InputBase } from "@mui/material";
import { spacingTokens, radiusTokens, typefaces } from "@/lib/theme";
import { money } from "../../lib";
import { pop } from "../../data";
import { CheckmarkCircle24Filled, Tag24Regular, Info24Regular, LockClosed24Regular, ShieldCheckmark24Regular } from "@fluentui/react-icons";
import Row from "../../Row";

export default function RightOrderSummary({ agreed, applyPromo, bg, border, canPlaceOrder, discount, fg, handlePlaceOrder, itemCount, items, main, navigate, placing, promo, promoError, promoInput, setAgreed, setPromo, setPromoInput, shippingFee, subtotal, total }) {
  return (
    <Box sx={{ order: { xs: 1, md: 2 }, position: { xs: "static", md: "sticky" }, top: spacingTokens.lg, alignSelf: "flex-start", minWidth: 0, width: "100%" }}>
      <Box sx={{ border: `1px solid ${border.primary}`, borderRadius: radiusTokens.md, p: { xs: 1.6, sm: spacingTokens.md ?? 2 }, mb: { xs: 2, sm: spacingTokens.md ?? 2 } }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.8 }}>
          <Typography sx={{ fontFamily: typefaces.primary, fontSize: 15.5, fontWeight: 800, color: fg.primary }}>Order summary</Typography>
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
          <Typography sx={{ fontFamily: typefaces.primary, fontSize: 15, fontWeight: 800, color: fg.primary }}>Total due</Typography>
          <Typography sx={{ fontFamily: typefaces.primary, fontSize: { xs: 17, sm: 19 }, fontWeight: 800, color: fg.primary }}>{money(total)}</Typography>
        </Stack>
    
        <Stack direction="row" alignItems="flex-start" gap={1} onClick={() => setAgreed(!agreed)} sx={{ mb: 1.8, cursor: "pointer" }}>
          <Box sx={{ width: 17, height: 17, borderRadius: 4, border: `1.5px solid ${agreed ? main.primary : border.primary}`, backgroundColor: agreed ? main.primary : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, mt: "1px" }}>
            {agreed && <Typography sx={{ fontSize: 11, color: "#fff", lineHeight: 1 }}>✓</Typography>}
          </Box>
          <Typography sx={{ fontSize: 12, color: fg.secondary, lineHeight: 1.5 }}>
            I agree to TetyHub's Terms of Service and cancellation policy for this booking.
          </Typography>
        </Stack>
    
        <Box
          onClick={handlePlaceOrder}
          sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0.9, backgroundColor: canPlaceOrder ? main.primary : border.primary, color: "#fff", borderRadius: radiusTokens.md, py: 1.4, minHeight: 48, cursor: canPlaceOrder ? "pointer" : "not-allowed", fontFamily: typefaces.primary, fontWeight: 700, fontSize: { xs: 13.5, sm: 14.5 }, textAlign: "center", opacity: placing ? 0.75 : 1, transition: "transform 0.15s ease, opacity 0.15s ease", "&:hover": canPlaceOrder ? { transform: "translateY(-1px)" } : undefined }}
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
  );
}
