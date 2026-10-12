// @ts-nocheck
import { useColor } from "@/contexts/color";
import { Typography } from "@mui/material";

// A small heading used to break up sections inside a SidePanel.
export function PanelSectionTitle({ children }) {
  const { fg } = useColor();
  return (
    <Typography
      sx={{
        fontSize: 11.5,
        fontWeight: 700,
        color: fg.tertiary,
        textTransform: "uppercase",
        letterSpacing: 0.5,
        mb: 1,
      }}
    >
      {children}
    </Typography>
  );
}

export default PanelSectionTitle;
