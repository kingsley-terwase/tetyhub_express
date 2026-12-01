import { Box, Typography } from "@mui/material";
import { useColor } from "@/contexts/color";
import { spacingTokens, typefaces } from "@/lib/theme";
import LoaderMark from "@/Utils/AppLoader/LoaderMark";

/**
 * Overlay loader for blocking actions (saving, signing out…): the animated TetyHub mark over a blurred backdrop.
 * @param {{ open?: boolean, message?: string }} props
 */
export default function ScreenLoader({ open = false, message }) {
  const { theme, fg } = useColor();
  if (!open) return null;
  return (
    <Box role="status" sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "fixed", inset: 0, zIndex: 9999, gap: spacingTokens.sm, backdropFilter: "blur(8px)", backgroundColor: theme === "light" ? "rgba(255,255,255,0.8)" : "rgba(4,8,18,0.8)" }}>
      <LoaderMark size={84} />
      {message && <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, color: fg.primary }}>{message}</Typography>}
    </Box>
  );
}
