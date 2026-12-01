import { useEffect, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import { Navigation24Regular } from "@fluentui/react-icons";
import { Logo } from "@/components/brand";
import { useColor } from "@/contexts/color";
import AccountMenu from "./AccountMenu";
import CartButton from "./CartButton";
import CategoryNav from "./CategoryNav";
import MobileDrawer from "./MobileDrawer";
import SearchBar from "./SearchBar";
import TopStrip from "./TopStrip";
import { useHeader } from "./useHeader";
import { NotificationBell } from "@/pages/notifications";

/** Jumia-style marketplace header: strip → logo/search/account/cart → category nav. */
export default function Header() {
  const { bg, border } = useColor();
  const header = useHeader();
  const [drawer, setDrawer] = useState(false);
  const [raised, setRaised] = useState(false);

  useEffect(() => {
    const onScroll = () => setRaised(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Box component="header" sx={{ position: "sticky", top: 0, zIndex: 1100, backgroundColor: bg.tertiary, borderBottom: `1px solid ${border.secondary}`, boxShadow: raised ? "0 10px 30px -18px rgba(11,27,51,.35)" : "none", transition: "box-shadow .3s" }}>
      <TopStrip />
      <Stack direction="row" alignItems="center" gap={{ xs: 1, md: 3 }} sx={{ maxWidth: 1400, mx: "auto", px: { xs: 1.5, md: 4 }, height: { xs: 62, md: 72 } }}>
        <IconButton onClick={() => setDrawer(true)} aria-label="Open menu" sx={{ display: { md: "none" } }}><Navigation24Regular /></IconButton>
        <Logo size={44} onClick={() => header.navigate("/")} sx={{ height: { xs: 34, md: 44 } }} />
        <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" }, justifyContent: "center" }}><SearchBar /></Box>
        <Box sx={{ flexGrow: { xs: 1, md: 0 } }} />
        {header.isAuthenticated && <NotificationBell />}
        <AccountMenu header={header} />
        <CartButton count={header.cartCount} onClick={() => header.navigate("/cart")} />
      </Stack>
      <Box sx={{ display: { xs: "block", md: "none" }, px: 1.5, pb: 1.25 }}><SearchBar /></Box>
      <CategoryNav />
      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} header={header} />
    </Box>
  );
}
