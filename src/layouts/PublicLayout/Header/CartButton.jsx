import { Badge, Box } from "@mui/material";
import { ShoppingBag24Filled } from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { palette, typefaces } from "@/lib/theme";

export default function CartButton({ count, onClick }) {
  const { fg, bg } = useColor();
  return (
    <Box component="button" type="button" onClick={onClick} aria-label="Cart" sx={{ display: "flex", alignItems: "center", gap: 1, flexShrink: 0, whiteSpace: "nowrap", px: 1.5, py: 1, border: 0, cursor: "pointer", borderRadius: 99, background: "none", fontFamily: typefaces.display, fontWeight: 800, fontSize: 14, color: fg.primary, transition: "background .2s", "&:hover": { backgroundColor: bg.secondary } }}>
      <Badge key={count} badgeContent={count} max={99} showZero={false} className={count ? "th-pop" : ""} sx={{ "& .MuiBadge-badge": { backgroundColor: palette.accent, color: "#fff", fontWeight: 900 } }}>
        <ShoppingBag24Filled style={{ fontSize: 24 }} />
      </Badge>
      <Box component="span" sx={{ display: { xs: "none", lg: "inline" } }}>Cart</Box>
    </Box>
  );
}
