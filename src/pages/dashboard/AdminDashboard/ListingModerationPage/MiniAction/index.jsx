// @ts-nocheck
import { palette, radiusTokens, typefaces } from "@/lib/theme";
import { Stack, Typography } from "@mui/material";

function MiniAction({ icon: Icon, label, tone, onClick, border, fg, main }) {
  const styles =
    tone === "primary"
      ? { backgroundColor: main?.primary, color: "#fff" }
      : tone === "danger"
        ? { backgroundColor: "rgba(248,81,73,0.1)", color: palette.danger }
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
      gap={0.4}
      onClick={onClick}
      sx={{
        ...styles,
        flex: 1,
        borderRadius: radiusTokens.sm ?? 8,
        py: 0.8,
        cursor: "pointer",
        transition: "opacity 0.15s ease",
        "&:hover": { opacity: 0.85 },
      }}
    >
      <Icon style={{ fontSize: 13 }} />
      <Typography sx={{ fontSize: 11, fontWeight: 700, fontFamily: typefaces.primary }}>
        {label}
      </Typography>
    </Stack>
  );
}

export default MiniAction;
