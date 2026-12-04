import { useState } from "react";
import { Box, Menu, MenuItem, ListItemIcon } from "@mui/material";
import { Apps24Regular, ChevronDown24Regular, Person24Filled, SignOut24Regular } from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";

/** "Login / Sign up" for guests; signed in: customers get My account, sellers/admins get Dashboard only (plus Log out). */
export default function AccountMenu({ header }) {
  const { fg, bg } = useColor();
  const [anchor, setAnchor] = useState(null);
  const { isAuthenticated, isCustomer, displayName, navigate, goDashboard, logout } = header;
  const close = () => setAnchor(null);
  const go = (fn) => () => { close(); fn(); };

  const trigger = {
    display: "flex", alignItems: "center", gap: 1, px: 1.5, py: 1, border: 0, cursor: "pointer", borderRadius: 99, background: "none",
    fontFamily: typefaces.display, fontWeight: 800, fontSize: 14, color: fg.primary, "&:hover": { backgroundColor: bg.secondary },
  };

  if (!isAuthenticated) {
    return (
      <Box component="button" type="button" onClick={() => navigate("/login")} sx={trigger}>
        <Person24Filled style={{ fontSize: 24, color: palette.primary }} />
        <Box component="span" sx={{ display: { xs: "none", lg: "inline" } }}>Login / Sign up</Box>
      </Box>
    );
  }

  return (
    <>
      <Box component="button" type="button" onClick={(e) => setAnchor(e.currentTarget)} sx={trigger}>
        <Box sx={{ width: 30, height: 30, borderRadius: "50%", display: "grid", placeItems: "center", color: "#fff", backgroundColor: palette.primary }}>{displayName.charAt(0).toUpperCase()}</Box>
        <Box component="span" sx={{ display: { xs: "none", lg: "inline" } }}>Hi, {displayName}</Box>
        <ChevronDown24Regular style={{ fontSize: 16 }} />
      </Box>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={close} slotProps={{ paper: { sx: { mt: 1, minWidth: 200, borderRadius: radius[5] } } }}>
        {!isCustomer && <MenuItem onClick={go(goDashboard)}><ListItemIcon><Apps24Regular style={{ fontSize: 20 }} /></ListItemIcon>Dashboard</MenuItem>}
        {isCustomer && <MenuItem onClick={go(() => navigate("/account"))}><ListItemIcon><Person24Filled style={{ fontSize: 20 }} /></ListItemIcon>My account</MenuItem>}
        <MenuItem onClick={go(logout)}><ListItemIcon><SignOut24Regular style={{ fontSize: 20 }} /></ListItemIcon>Log out</MenuItem>
      </Menu>
    </>
  );
}
