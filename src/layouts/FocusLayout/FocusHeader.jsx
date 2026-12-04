import { Box, Stack, Typography } from "@mui/material";
import { LockClosed16Regular, ArrowLeft20Regular } from "@fluentui/react-icons";
import { useLocation } from "react-router-dom";
import { Logo } from "@/components/brand";
import { useColor } from "@/contexts/color";
import { palette, typefaces } from "@/lib/theme";
import CartButton from "../PublicLayout/Header/CartButton";
import { useHeader } from "../PublicLayout/Header/useHeader";
import CheckoutSteps from "./CheckoutSteps";
import { STEPS, stepIndex } from "./steps";

const link = { display: "flex", alignItems: "center", gap: 0.6, whiteSpace: "nowrap", flexShrink: 0, border: 0, background: "none", cursor: "pointer", fontFamily: typefaces.display, fontWeight: 700, fontSize: 13.5, px: 1, py: 0.75, borderRadius: 99 };

/**
 * Header for the buying flow (cart → checkout → confirmation) and order tracking.
 * Deliberately stripped down — no search or category menu — so nothing pulls people away from paying.
 */
export default function FocusHeader() {
  const { bg, fg, border } = useColor();
  const { pathname } = useLocation();
  const header = useHeader();
  const current = stepIndex(pathname);
  const inFlow = current !== -1;
  const secure = pathname.startsWith("/checkout") || pathname.startsWith("/cart");

  return (
    <Box component="header" sx={{ position: "sticky", top: 0, zIndex: 1100, backgroundColor: bg.tertiary, borderBottom: `1px solid ${border.secondary}` }}>
      <Stack direction="row" alignItems="center" gap={{ xs: 1, md: 3 }} sx={{ maxWidth: 1400, mx: "auto", px: { xs: 1.5, md: 4 }, height: { xs: 58, md: 68 } }}>
        <Logo size={40} onClick={() => header.navigate("/")} sx={{ height: { xs: 32, md: 40 } }} />

        <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "center", minWidth: 0 }}>
          {inFlow ? (
            <>
              <Box sx={{ display: { xs: "none", md: "block" } }}><CheckoutSteps current={current} onGo={header.navigate} /></Box>
              <Typography noWrap sx={{ display: { xs: "block", md: "none" }, minWidth: 0, fontFamily: typefaces.display, fontWeight: 800, fontSize: { xs: 12.5, sm: 14 }, color: fg.primary }}>Step {current + 1} of {STEPS.length} · {STEPS[current].label}</Typography>
            </>
          ) : (
            <Typography noWrap sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: { xs: 14, md: 17 }, color: fg.primary }}>Track your order</Typography>
          )}
        </Box>

        {secure && <Stack direction="row" alignItems="center" gap={0.6} sx={{ display: { xs: "none", xl: "flex" }, flexShrink: 0, whiteSpace: "nowrap", color: palette.success, fontWeight: 700, fontSize: 13 }}><LockClosed16Regular />Secure checkout</Stack>}
        <Box component="button" type="button" onClick={() => header.navigate("/categories")} aria-label="Continue shopping" sx={{ ...link, color: fg.secondary, display: { xs: "none", md: "flex" }, "&:hover": { color: palette.primary } }}><ArrowLeft20Regular style={{ fontSize: 17 }} /><Box component="span" sx={{ display: { md: "none", lg: "inline" } }}>Continue shopping</Box></Box>
        <CartButton count={header.cartCount} onClick={() => header.navigate("/cart")} />
      </Stack>
    </Box>
  );
}
