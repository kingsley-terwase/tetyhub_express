import { radius, spacingTokens, typefaces, palette } from "@/lib/theme";
import { alpha } from "@/config/brand";
import { useColor } from "@/contexts/color";
import { ChevronLeftFilled } from "@fluentui/react-icons";
import { Box, Stack } from "@mui/material";

/** @typedef {import("@/types/global.d.js").NavItem} NavProps */

/**
 * Sidebar link. Colours come from the theme only (per-item rainbow colours are
 * gone). Pass `onDark` when rendered on the dark brand sidebar.
 *
 * @param {Object} props
 * @param {NavProps & { badge?: string | number }} props.nav
 * @param {() => void} props.onNavigate
 * @param {boolean} props.active
 * @param {string} [props.y]
 * @param {string} [props.x]
 * @param {boolean} [props.subNavOpen]
 * @param {boolean} [props.onDark]
 */
export default function NavLink({
  nav,
  onNavigate,
  active,
  y = "9px",
  x = "12px",
  subNavOpen = false,
  onDark = false,
}) {
  const { elevate, fg, main } = useColor();
  const hasSubNav = nav?.sub && nav?.sub?.length > 0;

  const idle = onDark ? "rgba(255,255,255,0.66)" : fg.secondary;
  const strong = onDark ? "#FFFFFF" : fg.primary;
  const hoverBg = onDark ? "rgba(255,255,255,0.07)" : elevate.primary;
  const activeBg = onDark ? "rgba(255,255,255,0.12)" : alpha(main.primary, 0.1);
  const iconColor = active ? (onDark ? palette.accent : main.primary) : idle;

  return (
    <Box
      component="div"
      role="link"
      onClick={onNavigate}
      sx={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        width: "100%",
        boxSizing: "border-box",
        fontFamily: typefaces.body,
        fontSize: 14,
        fontWeight: active ? 600 : 500,
        py: y,
        pl: x,
        pr: hasSubNav ? `calc(${x} + 20px)` : x,
        lineHeight: 1,
        backgroundColor: active ? activeBg : "transparent",
        borderRadius: radius[4],
        flexShrink: 0,
        cursor: "pointer",
        color: active ? strong : idle,
        transition: "background-color .2s ease, color .2s ease",
        "&::before": {
          content: '""',
          position: "absolute",
          left: 0,
          top: "22%",
          bottom: "22%",
          width: 3,
          borderRadius: "0 3px 3px 0",
          backgroundColor: onDark ? palette.accent : main.primary,
          opacity: active ? 1 : 0,
          transition: "opacity .2s ease",
        },
        "& *": { flexShrink: 0 },
        "&:hover": {
          backgroundColor: active ? activeBg : hoverBg,
          color: strong,
          "& svg": { color: onDark ? palette.accent : main.primary },
        },
        "& .indicator": {
          position: "absolute",
          top: "50%",
          right: spacingTokens.sm,
          transform: subNavOpen ? "translateY(-50%) rotate(90deg)" : "translateY(-50%) rotate(0deg)",
          transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          height: "16px",
          width: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "6px",
          backgroundColor: onDark ? "rgba(255,255,255,0.1)" : alpha(fg.primary, 0.08),
        },
      }}
    >
      <nav.icon fontSize={19} style={{ display: "block", color: iconColor, transition: "color .2s ease" }} />
      <Box component="span" sx={{ userSelect: "none", lineHeight: 1, flexGrow: 1 }}>
        {nav?.label}
      </Box>
      {nav?.badge !== undefined && nav?.badge !== null && nav?.badge !== "" && (
        <Box
          component="span"
          sx={{
            ml: "auto",
            minWidth: 20,
            height: 20,
            px: "6px",
            borderRadius: radius.full,
            display: "grid",
            placeItems: "center",
            fontSize: 11,
            fontWeight: 700,
            color: palette.primaryDark,
            backgroundColor: palette.accent,
          }}
        >
          {nav.badge}
        </Box>
      )}
      {hasSubNav && (
        <Stack alignItems="center" justifyContent="center" component="div" className="indicator">
          <ChevronLeftFilled fontSize={12} />
        </Stack>
      )}
    </Box>
  );
}
