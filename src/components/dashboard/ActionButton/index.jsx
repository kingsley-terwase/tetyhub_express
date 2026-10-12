import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";
import { alpha } from "@/config/brand";
import { Box } from "@mui/material";

/* ─────────────────────────── ActionButton ─────────────────────────── */

/** Small branded button used across vendor pages (keeps them off raw MUI defaults). */
export function ActionButton({ children, variant = "primary", onClick, disabled, icon: Icon, size = "md", sx, ...rest }) {
  const { fg, border } = useColor();
  const styles = {
    primary: { color: "#fff", backgroundColor: palette.primary, border: `1px solid ${palette.primary}`, hover: palette.primaryDark },
    accent: { color: palette.primaryDark, backgroundColor: palette.accent, border: `1px solid ${palette.accent}`, hover: palette.accent },
    outline: { color: fg.primary, backgroundColor: "transparent", border: `1px solid ${border.primary}`, hover: alpha(palette.primary, 0.06) },
    danger: { color: palette.danger, backgroundColor: alpha(palette.danger, 0.1), border: `1px solid ${alpha(palette.danger, 0.25)}`, hover: alpha(palette.danger, 0.18) },
    ghost: { color: palette.primary, backgroundColor: "transparent", border: "1px solid transparent", hover: alpha(palette.primary, 0.08) },
  }[variant];
  return (
    <Box
      component="button"
      type="button"
      onClick={onClick}
      disabled={disabled}
      {...rest}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 0.75,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.55 : 1,
        px: size === "sm" ? 1.5 : 2.25,
        py: size === "sm" ? 0.7 : 1,
        borderRadius: radius[4],
        fontFamily: typefaces.body,
        fontSize: size === "sm" ? 13 : 14,
        fontWeight: 600,
        whiteSpace: "nowrap",
        color: styles.color,
        backgroundColor: styles.backgroundColor,
        border: styles.border,
        transition: "all .2s ease",
        "&:hover:not(:disabled)": { backgroundColor: styles.hover, filter: variant === "accent" ? "brightness(0.96)" : undefined },
        ...sx,
      }}
    >
      {Icon && <Icon style={{ fontSize: size === "sm" ? 16 : 18 }} />}
      {children}
    </Box>
  );
}

export default ActionButton;
