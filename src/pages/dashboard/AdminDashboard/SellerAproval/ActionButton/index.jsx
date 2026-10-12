// @ts-nocheck
import { palette, radiusTokens, typefaces } from "@/lib/theme";
import { Stack, Typography } from "@mui/material";

function ActionButton({
  icon: Icon,
  label,
  variant,
  onClick,
  border,
  fg,
  main,
}) {
  const styles =
    variant === "primary"
      ? {
          backgroundColor: main?.primary,
          color: "#fff",
          border: "1px solid transparent",
        }
      : variant === "danger"
        ? {
            backgroundColor: "transparent",
            color: palette.danger,
            border: "1px solid rgba(248,81,73,0.4)",
          }
        : {
            backgroundColor: "transparent",
            color: fg?.secondary,
            border: `1px solid ${border?.primary}`,
          };

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="center"
      gap={0.6}
      onClick={onClick}
      sx={{
        ...styles,
        borderRadius: radiusTokens.sm ?? 8,
        px: 1.4,
        py: 0.9,
        cursor: "pointer",
        flex: { xs: 1, md: "0 0 auto" },
        transition: "opacity 0.15s ease",
        "&:hover": { opacity: 0.85 },
      }}
    >
      <Icon style={{ fontSize: 15 }} />
      <Typography
        sx={{ fontSize: 12.5, fontWeight: 700, fontFamily: typefaces.primary }}
      >
        {label}
      </Typography>
    </Stack>
  );
}

export default ActionButton;
