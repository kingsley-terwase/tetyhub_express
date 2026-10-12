// @ts-nocheck
import { useColor } from "@/contexts/color";
import { palette, radiusTokens, typefaces } from "@/lib/theme";
import { Stack, Typography } from "@mui/material";

// Small icon-only or icon+label button used in table row actions.
export function RowAction({ icon: Icon, label, tone, onClick }) {
  const { border, fg, main } = useColor();
  const styles =
    tone === "primary"
      ? { backgroundColor: main.primary, color: "#fff" }
      : tone === "danger"
        ? { backgroundColor: "rgba(248,81,73,0.1)", color: palette.danger }
        : {
            backgroundColor: "transparent",
            color: fg.secondary,
            border: `1px solid ${border.primary}`,
          };
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="center"
      gap={0.5}
      onClick={onClick}
      sx={{
        ...styles,
        borderRadius: radiusTokens.sm ?? 8,
        px: 1.2,
        py: 0.7,
        cursor: "pointer",
        flexShrink: 0,
        transition: "opacity 0.15s ease",
        "&:hover": { opacity: 0.85 },
      }}
    >
      {Icon && <Icon style={{ fontSize: 13.5 }} />}
      <Typography
        sx={{
          fontSize: 11.5,
          fontWeight: 700,
          fontFamily: typefaces.primary,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </Typography>
    </Stack>
  );
}

export default RowAction;
