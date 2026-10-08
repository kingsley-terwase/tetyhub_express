// @ts-nocheck
import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  InputBase,
  IconButton,
  Badge,
  Button,
  Stack,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  Search24Regular,
  ShoppingBag24Filled,
  Navigation24Regular,
  Dismiss24Regular,
  QuestionCircle24Regular,
  ChevronRight24Regular,
  ChevronDown24Regular,
  Tag24Regular,
  PeopleCommunity24Regular,
  Person24Filled,
  Apps24Regular,
  SignOut24Regular,
} from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { spacingTokens, radius, radiusTokens } from "@/lib/theme";
import CategoriesMenu from "./CategoriesMenu";
import { NAV_LINKS } from "./data";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth";
import { getRoleBasePath } from "@/lib/roles";
import { useCart } from "@/Hooks/cart";
// Adjust this path to wherever useLogout actually lives in your project —
// it sits next to useAuthStore per the file you shared.
import { useLogout } from "@/Hooks/auth";

const HEADING_FONT = "Syne";

/** Exact label → icon, matching the real NAV_LINKS in data.js. Falls back to a
 * generic chevron so a future link added without an entry here doesn't break. */
const NAV_ICONS = {
  "Sell on TETYHUB": Tag24Regular,
  Services: PeopleCommunity24Regular,
  Support: QuestionCircle24Regular,
};

function getNavIcon(label = "") {
  // @ts-ignore
  return NAV_ICONS[label] ?? ChevronRight24Regular;
}

export default function Header() {
  const { bg, fg, border, main } = useColor();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [accountMenuAnchor, setAccountMenuAnchor] = useState(null);
  const accountMenuOpen = Boolean(accountMenuAnchor);
  const navigate = useNavigate();

  const user = useAuthStore((s) => s.user);
  const permission = useAuthStore((s) => s.permission);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const { cart, lineItemCount, fetchCart } = useCart();
  const { logout } = useLogout();

  // Load the cart whenever there's a signed-in user to load it for — this is
  // what actually makes the badge show a number. It was never being called
  // before, so `cart` stayed null forever no matter how many items were added.
  useEffect(() => {
    if (isAuthenticated) {
      fetchCart({ silent: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const handleLogin = () => {
    navigate("/login");
  };

  const handleHome = () => {
    navigate("/");
  };

  const handleCart = () => {
    navigate("/cart");
  };

  const openAccountMenu = (event) => setAccountMenuAnchor(event.currentTarget);
  const closeAccountMenu = () => setAccountMenuAnchor(null);

  const handleDashboard = () => {
    closeAccountMenu();
    navigate(getRoleBasePath(permission));
  };

  const handleLogout = async () => {
    closeAccountMenu();
    await logout();
  };

  return (
    <Box
      component="header"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        backgroundColor: bg.primary,
        // borderBottom: `1px solid ${border.primary}`,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: spacingTokens.lg,
          px: { xs: spacingTokens.sm, md: spacingTokens.xl },
          py: spacingTokens.sm,
        }}
      >
        <IconButton
          onClick={() => setDrawerOpen(true)}
          sx={{
            display: { xs: "flex", lg: "none" },
            color: fg.primary,
            flexShrink: 0,
          }}
          aria-label="Open menu"
        >
          <Navigation24Regular style={{ fontSize: 22 }} />
        </IconButton>

        <Typography
          onClick={handleHome}
          sx={{
            fontSize: 22,
            fontWeight: 800,
            cursor: "pointer",
            color: fg.primary,
            flexShrink: 0,
          }}
        >
          TETY
          <Box component="span" sx={{ color: main.primary }}>
            HUB
          </Box>
        </Typography>

        <Box sx={{ display: { xs: "none", md: "block" } }}>
          <CategoriesMenu />
        </Box>

        <Box
          sx={{
            flexGrow: 1,
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: spacingTokens.xs,
            backgroundColor: bg.secondary,
            border: `1px solid ${border.primary}`,
            borderRadius: radiusTokens["5xl"],
            px: spacingTokens.sm,
            py: 0.45,
          }}
        >
          <Search24Regular style={{ fontSize: 18, color: fg.secondary }} />
          <InputBase
            placeholder="Search products, services, and sellers"
            sx={{
              fontSize: 14,
              flexGrow: 1,
              fontFamily: HEADING_FONT,
              color: fg.primary,
              "& input::placeholder": { color: fg.secondary, opacity: 1 },
            }}
          />
        </Box>

        <Stack
          direction="row"
          spacing={spacingTokens.md}
          alignItems="center"
          sx={{ display: { xs: "none", lg: "flex" } }}
        >
          {NAV_LINKS.map((link) => {
            const Icon = getNavIcon(link.label);
            return (
              <Stack
                key={link.href}
                component="a"
                href={link.href}
                direction="row"
                alignItems="center"
                gap={0.5}
                sx={{ textDecoration: "none" }}
              >
                <Icon style={{ fontSize: 16, color: fg.secondary }} />
                <Typography
                  sx={{
                    fontFamily: HEADING_FONT,
                    fontSize: 14,
                    fontWeight: 600,
                    color: fg.primary,
                    whiteSpace: "nowrap",
                  }}
                >
                  {link.label}
                </Typography>
              </Stack>
            );
          })}
        </Stack>

        {/* This Stack (cart + account) has no responsive `display` hiding on
            itself, so the cart icon renders at every breakpoint — only the
            account UI inside it changes between the icon-only mobile view
            and the full greeting on larger screens. */}
        <Stack
          direction="row"
          spacing={spacingTokens.xs}
          alignItems="center"
          sx={{ flexShrink: 0, ml: "auto" }}
        >
          <IconButton
            onClick={handleCart}
            size="small"
            sx={{ color: fg.primary }}
            aria-label="Cart"
          >
            <Badge
              badgeContent={lineItemCount}
              color="error"
              max={99}
              invisible={lineItemCount === 0}
            >
              <ShoppingBag24Filled style={{ fontSize: 20 }} />
            </Badge>
          </IconButton>

          {isAuthenticated ? (
            <>
              <Stack
                direction="row"
                alignItems="center"
                gap={0.5}
                onClick={openAccountMenu}
                aria-haspopup="true"
                aria-expanded={accountMenuOpen ? "true" : undefined}
                sx={{
                  display: { xs: "none", sm: "flex" },
                  cursor: "pointer",
                  pl: 0.5,
                  pr: 1,
                  py: 0.6,
                  borderRadius: radius.full,
                  backgroundColor: bg.secondary,
                  border: `1px solid ${border.primary}`,
                }}
              >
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
                    flexShrink: 0,
                  }}
                >
                  <Person24Filled style={{ fontSize: 14 }} />
                </Box>
                <Typography
                  sx={{
                    fontFamily: HEADING_FONT,
                    fontSize: 13.5,
                    fontWeight: 700,
                    color: fg.primary,
                    whiteSpace: "nowrap",
                  }}
                >
                  {user?.firstname || "there"}
                </Typography>
                <ChevronDown24Regular style={{ fontSize: 14, color: fg.secondary }} />
              </Stack>

              <Menu
                anchorEl={accountMenuAnchor}
                open={accountMenuOpen}
                onClose={closeAccountMenu}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
              >
                <MenuItem onClick={handleDashboard}>
                  <ListItemIcon>
                    <Apps24Regular style={{ fontSize: 18 }} />
                  </ListItemIcon>
                  Dashboard
                </MenuItem>
                <MenuItem onClick={handleLogout}>
                  <ListItemIcon>
                    <SignOut24Regular style={{ fontSize: 18 }} />
                  </ListItemIcon>
                  Logout
                </MenuItem>
              </Menu>
            </>
          ) : (
            <Button
              variant="contained"
              size="small"
              onClick={handleLogin}
              sx={{
                display: { xs: "none", sm: "inline-flex" },
                fontFamily: HEADING_FONT,
                textTransform: "none",
                fontWeight: 600,
                backgroundColor: main.primary,
                borderRadius: radius.full,
                px: spacingTokens.md,
              }}
            >
              Get started
            </Button>
          )}
        </Stack>
      </Box>

      {/* Mobile drawer — search + nav links + account, mirrors desktop content.
          A dropdown menu is awkward inside an already-open drawer, so Dashboard
          and Logout are shown as plain list items instead — same two actions,
          simpler tap targets. */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 280, backgroundColor: bg.primary, height: "100%" }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ p: spacingTokens.md }}
          >
            <Typography
              sx={{ fontSize: 18, fontWeight: 800, color: fg.primary }}
            >
              TETY
              <Box component="span" sx={{ color: main.primary }}>
                HUB
              </Box>
            </Typography>
            <IconButton
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
            >
              <Dismiss24Regular style={{ fontSize: 20, color: fg.primary }} />
            </IconButton>
          </Stack>

          <Box sx={{ px: spacingTokens.md, pb: spacingTokens.sm }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: spacingTokens.xs,
                backgroundColor: bg.secondary,
                border: `1px solid ${border.primary}`,
                borderRadius: radiusTokens.lg,
                px: spacingTokens.md,
                py: 0.75,
              }}
            >
              <Search24Regular style={{ fontSize: 18, color: fg.secondary }} />
              <InputBase
                placeholder="Search products..."
                sx={{
                  fontSize: 14,
                  flexGrow: 1,
                  color: fg.primary,
                  "& input::placeholder": { color: fg.secondary, opacity: 1 },
                }}
              />
            </Box>
          </Box>

          <Divider sx={{ borderColor: border.primary }} />

          <List>
            {NAV_LINKS.map((link) => {
              const Icon = getNavIcon(link.label);
              return (
                <ListItemButton
                  key={link.href}
                  component="a"
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <Icon style={{ fontSize: 20, color: fg.secondary }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={link.label}
                    primaryTypographyProps={{
                      sx: {
                        fontFamily: HEADING_FONT,
                        fontSize: 14,
                        color: fg.primary,
                      },
                    }}
                  />
                </ListItemButton>
              );
            })}
          </List>

          <Divider sx={{ borderColor: border.primary }} />

          <Box sx={{ px: spacingTokens.md, py: spacingTokens.sm }}>
            {isAuthenticated ? (
              <>
                <Stack direction="row" alignItems="center" gap={1} sx={{ px: 1, pb: 1 }}>
                  <Box
                    sx={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      backgroundColor: main.primary,
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Person24Filled style={{ fontSize: 15 }} />
                  </Box>
                  <Typography
                    sx={{
                      fontFamily: HEADING_FONT,
                      fontSize: 14,
                      fontWeight: 700,
                      color: fg.primary,
                    }}
                  >
                    Hi, {user?.firstname || "there"}
                  </Typography>
                </Stack>

                <ListItemButton
                  onClick={() => {
                    setDrawerOpen(false);
                    handleDashboard();
                  }}
                  sx={{ borderRadius: radiusTokens.sm ?? 8 }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <Apps24Regular style={{ fontSize: 20, color: fg.secondary }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Dashboard"
                    primaryTypographyProps={{
                      sx: { fontFamily: HEADING_FONT, fontSize: 14, color: fg.primary },
                    }}
                  />
                </ListItemButton>

                <ListItemButton
                  onClick={async () => {
                    setDrawerOpen(false);
                    await logout();
                  }}
                  sx={{ borderRadius: radiusTokens.sm ?? 8 }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <SignOut24Regular style={{ fontSize: 20, color: fg.secondary }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Logout"
                    primaryTypographyProps={{
                      sx: { fontFamily: HEADING_FONT, fontSize: 14, color: fg.primary },
                    }}
                  />
                </ListItemButton>
              </>
            ) : (
              <Button
                fullWidth
                variant="contained"
                onClick={() => {
                  setDrawerOpen(false);
                  handleLogin();
                }}
                sx={{
                  fontFamily: HEADING_FONT,
                  textTransform: "none",
                  fontWeight: 600,
                  backgroundColor: main.primary,
                  borderRadius: radius.full,
                }}
              >
                Get started
              </Button>
            )}
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
}