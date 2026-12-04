import { Box, Divider, Drawer, IconButton, List, ListItemButton, ListItemText, Stack } from "@mui/material";
import { Dismiss24Regular } from "@fluentui/react-icons";
import { Logo } from "@/components/brand";
import { palette, typefaces } from "@/lib/theme";
import { NAV_LINKS } from "./data";
import SearchBar from "./SearchBar";

export default function MobileDrawer({ open, onClose, header }) {
  const { navigate, isAuthenticated, isCustomer, goDashboard, logout } = header;
  const go = (fn) => () => { onClose(); fn(); };
  const item = (label, fn) => (
    <ListItemButton key={label} onClick={go(fn)} sx={{ borderRadius: 2 }}>
      <ListItemText primary={label} primaryTypographyProps={{ fontFamily: typefaces.display, fontWeight: 800 }} />
    </ListItemButton>
  );

  return (
    <Drawer open={open} onClose={onClose} PaperProps={{ sx: { width: 310, p: 2 } }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
        <Logo size={34} onClick={go(() => navigate("/"))} />
        <IconButton onClick={onClose} aria-label="Close menu"><Dismiss24Regular /></IconButton>
      </Stack>
      <Box sx={{ mb: 2 }} onClick={(e) => e.stopPropagation()}><SearchBar /></Box>
      <List sx={{ flexGrow: 1 }}>
        {item("All categories", () => navigate("/categories"))}
        {NAV_LINKS.map((l) => item(l.label, () => navigate(l.href)))}
      </List>
      <Divider sx={{ my: 1 }} />
      {isAuthenticated ? (
        <>{!isCustomer && item("Dashboard", goDashboard)}{isCustomer && item("My account", () => navigate("/account"))}{item("Log out", logout)}</>
      ) : (
        <Box component="button" type="button" onClick={go(() => navigate("/login"))} sx={{ mt: 1, py: 1.4, border: 0, cursor: "pointer", borderRadius: 99, fontFamily: typefaces.display, fontWeight: 800, color: "#fff", backgroundColor: palette.primary }}>Login / Sign up</Box>
      )}
    </Drawer>
  );
}
