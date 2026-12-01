import { Box, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Cart24Regular, Heart24Regular, ShieldCheckmark24Filled } from "@fluentui/react-icons";
import { Stars } from "@/components/market";
import { formatNaira } from "@/config/platform";
import { useColor } from "@/contexts/color";
import { alpha } from "@/config/brand";
import { palette, radius, typefaces } from "@/lib/theme";
import Variants from "./Variants";

/** Title, price, stock, variants, quantity and the buy buttons. */
export default function BuyBox({ product, qty, setQty, variantId, setVariantId, busy, add, save }) {
  const { fg, border } = useColor();
  const navigate = useNavigate();
  const btn = { py: 1.6, cursor: "pointer", borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 900, fontSize: 16, transition: "transform .2s", "&:hover:not(:disabled)": { transform: "translateY(-3px)" }, "&:disabled": { opacity: 0.55, cursor: "not-allowed" } };
  return (
    <Stack gap={2.25}>
      {product.brand && <Typography sx={{ fontWeight: 800, color: palette.primary, letterSpacing: ".04em" }}>{product.brand}</Typography>}
      <Typography component="h1" sx={{ fontFamily: typefaces.display, fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1.15, fontSize: { xs: 26, md: 34 }, color: fg.primary }}>{product.name}</Typography>
      <Stack direction="row" alignItems="center" gap={1.5}><Stars value={product.rating} count={product.reviews} size={17} />{product.seller && <Typography sx={{ color: fg.secondary }}>Sold by <strong onClick={product.vendorId ? () => navigate(`/store/${product.vendorId}`) : undefined} style={{ cursor: product.vendorId ? "pointer" : "default", textDecoration: product.vendorId ? "underline" : "none" }}>{product.seller}</strong></Typography>}</Stack>
      <Stack direction="row" alignItems="baseline" gap={1.5} flexWrap="wrap">
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 40, letterSpacing: "-0.03em", color: fg.primary }}>{formatNaira(product.price)}</Typography>
        {product.original && <Typography sx={{ fontSize: 18, color: fg.tertiary, textDecoration: "line-through" }}>{formatNaira(product.original)}</Typography>}
        {product.discount && <Box sx={{ px: 1.25, py: 0.3, borderRadius: radius.full, fontWeight: 900, color: palette.hot, backgroundColor: alpha(palette.hot, 0.12) }}>Save {product.discount}%</Box>}
      </Stack>
      {product.shortDescription && <Typography sx={{ color: fg.secondary, lineHeight: 1.65 }}>{product.shortDescription}</Typography>}
      <Typography sx={{ fontWeight: 800, color: !product.inStock ? palette.danger : product.lowStock ? palette.hot : palette.success }}>
        {!product.inStock ? "Out of stock" : product.lowStock ? `Only ${product.stock} left — order soon` : "In stock"}{product.freeShipping && product.inStock ? " · Free shipping" : ""}
      </Typography>
      <Variants variants={product.variants} value={variantId} onChange={setVariantId} />
      <Stack direction="row" alignItems="center" gap={2}>
        <Stack direction="row" alignItems="center" sx={{ border: `1.5px solid ${border.primary}`, borderRadius: radius.full }}>
          {[["−", -1], ["+", 1]].map(([label, d], i) => (
            <Stack key={label} direction="row" alignItems="center">
              {i === 1 && <Typography sx={{ minWidth: 34, textAlign: "center", fontWeight: 900 }}>{qty}</Typography>}
              <Box component="button" type="button" aria-label={d < 0 ? "Decrease quantity" : "Increase quantity"} onClick={() => setQty((q) => Math.max(1, q + d))} sx={{ width: 42, height: 42, border: 0, background: "none", cursor: "pointer", fontSize: 22, fontWeight: 800, color: fg.primary }}>{label}</Box>
            </Stack>
          ))}
        </Stack>
      </Stack>
      <Stack direction={{ xs: "column", sm: "row" }} gap={1.5}>
        <Box component="button" type="button" disabled={busy || !product.inStock} onClick={() => add()} sx={{ ...btn, flex: 1, border: 0, color: "#fff", backgroundColor: palette.accent, display: "flex", alignItems: "center", justifyContent: "center", gap: 1 }}><Cart24Regular style={{ fontSize: 22 }} />{busy ? "Adding…" : "Add to cart"}</Box>
        <Box component="button" type="button" disabled={busy || !product.inStock} onClick={() => add({ thenCheckout: true })} sx={{ ...btn, flex: 1, border: 0, color: "#fff", backgroundColor: palette.primary }}>Buy now</Box>
        <Box component="button" type="button" aria-label="Save to wishlist" onClick={save} sx={{ ...btn, px: 2.25, color: palette.hot, backgroundColor: "transparent", border: `1.5px solid ${border.primary}` }}><Heart24Regular style={{ fontSize: 22 }} /></Box>
      </Stack>
      <Stack direction="row" gap={1} alignItems="center" sx={{ p: 1.75, borderRadius: radius[6], backgroundColor: alpha(palette.success, 0.1) }}>
        <ShieldCheckmark24Filled style={{ fontSize: 22, color: palette.success }} />
        <Typography sx={{ fontSize: 13.5, color: fg.secondary }}>Your payment is protected until your order arrives as described.</Typography>
      </Stack>
    </Stack>
  );
}
