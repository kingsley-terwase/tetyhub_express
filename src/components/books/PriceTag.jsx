import { Typography } from "@mui/material";
import { formatNaira } from "@/config/platform";
import { palette, typefaces } from "@/lib/theme";

export default function PriceTag({ price, size = 18, color }) {
  const free = !price;
  return (
    <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: size, color: free ? palette.success : color }}>
      {free ? "Free" : formatNaira(price)}
    </Typography>
  );
}
