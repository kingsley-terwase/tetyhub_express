import { paths } from "@/lib/slug";
import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Heart24Filled, Heart24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { formatNaira } from "@/config/platform";
import { useColor } from "@/contexts/color";
import { palette, radius, shadowColors, typefaces } from "@/lib/theme";
import SmartImage from "../SmartImage";
import Stars from "../Stars";
import AddToCart from "./AddToCart";
import StockBar from "./StockBar";

/** Jumia-style product tile. `product` must come from normalizeProduct(). */
export default function ProductCard({ product, width }) {
  const navigate = useNavigate();
  const { bg, fg, border, theme } = useColor();
  const [liked, setLiked] = useState(false);

  return (
    <Box
      onClick={() => navigate(paths.product(product))}
      className="th-lift th-zoom"
      sx={{ position: "relative", width, cursor: "pointer", overflow: "hidden", borderRadius: radius[6], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}`, "&:hover": { boxShadow: shadowColors[theme].lg, "& .th-add": { transform: "translateY(0)" }, "& .th-heart": { opacity: 1 } } }}
    >
      <Box sx={{ position: "relative" }}>
        <SmartImage src={product.image} alt={product.name} ratio="1 / 1" />
        {product.discount && (
          <Box sx={{ position: "absolute", top: 10, right: 10, px: 1, py: 0.3, borderRadius: radius.full, fontSize: 12, fontWeight: 900, color: palette.accent, backgroundColor: "#fff3e0" }}>
            -{product.discount}%
          </Box>
        )}
        <Box component="button" type="button" aria-label="Save to wishlist" className="th-heart"
          onClick={(e) => { e.stopPropagation(); setLiked((v) => !v); }}
          sx={{ position: "absolute", top: 8, left: 8, width: 34, height: 34, border: 0, cursor: "pointer", borderRadius: "50%", display: "grid", placeItems: "center", color: liked ? palette.hot : fg.secondary, backgroundColor: "#fff", opacity: { xs: 1, md: liked ? 1 : 0 }, transition: "opacity .2s, transform .2s", "&:hover": { transform: "scale(1.15)" } }}>
          {liked ? <Heart24Filled className="th-pop" style={{ fontSize: 19 }} /> : <Heart24Regular style={{ fontSize: 19 }} />}
        </Box>
      </Box>

      <Stack gap={0.6} sx={{ p: 1.5, pb: 2 }}>
        <Typography sx={{ minHeight: 40, fontSize: 14, fontWeight: 600, lineHeight: 1.4, color: fg.primary, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {product.name}
        </Typography>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 18, letterSpacing: "-0.01em", color: fg.primary }}>{formatNaira(product.price)}</Typography>
        <Box sx={{ minHeight: 18 }}>
          {product.original && <Typography sx={{ fontSize: 13, color: fg.tertiary, textDecoration: "line-through" }}>{formatNaira(product.original)}</Typography>}
        </Box>
        <Stars value={product.rating} count={product.reviews} />
        <StockBar stock={product.stock} />
      </Stack>
      <AddToCart product={product} />
    </Box>
  );
}
