// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";

function StatChip({ label, value, onClick, border, fg, main }) {
  return (
    <Stack
      onClick={onClick}
      alignItems="center"
      justifyContent="center"
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        py: 1.4,
        cursor: onClick ? "pointer" : "default",
        transition: "border-color 0.15s ease",
        "&:hover": onClick ? { borderColor: main.primary } : undefined,
      }}
    >
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 19,
          fontWeight: 800,
          color: fg.primary,
        }}
      >
        {value}
      </Typography>
      <Typography sx={{ fontSize: 11, color: fg.tertiary, mt: 0.2 }}>
        {label}
      </Typography>
    </Stack>
  );
}

export default StatChip;
