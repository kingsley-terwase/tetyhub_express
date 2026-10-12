// @ts-nocheck
import { Stack } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

function GhostButton({ children, onClick, main, fg, border }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="center"
      gap={0.8}
      onClick={onClick}
      sx={{
        border: `1px solid ${border.primary}`,
        color: fg.primary,
        borderRadius: radiusTokens.sm ?? 8,
        px: 1.8,
        py: 1.1,
        fontSize: 13,
        fontWeight: 700,
        cursor: "pointer",
        minHeight: 44,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </Stack>
  );
}

export default GhostButton;
