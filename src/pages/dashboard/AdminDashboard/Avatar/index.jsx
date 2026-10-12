// @ts-nocheck
import { useColor } from "@/contexts/color";
import { Box } from "@mui/material";
import { typefaces } from "@/lib/theme";

// Initials avatar — used anywhere a person/business needs a face.
export function Avatar({ name, size = 34, accent }) {
  const { main } = useColor();
  const color = accent ?? main.primary;
  const initials = (name || "?")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: `${color}1c`,
        color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.38,
        fontWeight: 700,
        fontFamily: typefaces.primary,
        flexShrink: 0,
      }}
    >
      {initials}
    </Box>
  );
}

export default Avatar;
