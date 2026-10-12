// @ts-nocheck
import { Stack } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";

function PrimaryButton({
  children,
  onClick,
  disabled,
  main,
  fullWidthMobile = true,
  icon: Icon,
}) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="center"
      gap={0.8}
      onClick={disabled ? undefined : onClick}
      sx={{
        backgroundColor: disabled ? `${main.primary}55` : main.primary,
        color: "#fff",
        borderRadius: radiusTokens.sm ?? 8,
        px: 2,
        py: 1.1,
        fontSize: 13,
        fontWeight: 700,
        fontFamily: typefaces.primary,
        cursor: disabled ? "not-allowed" : "pointer",
        minHeight: 44,
        width: { xs: fullWidthMobile ? "100%" : "auto", sm: "auto" },
        flexShrink: 0,
        whiteSpace: "nowrap",
        transition: "transform 0.15s ease",
        "&:hover": disabled ? undefined : { transform: "translateY(-1px)" },
      }}
    >
      {Icon && <Icon style={{ fontSize: 16 }} />}
      {children}
    </Stack>
  );
}

export default PrimaryButton;
