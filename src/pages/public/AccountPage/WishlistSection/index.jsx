// @ts-nocheck
import { useEffect } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Heart24Regular } from "@fluentui/react-icons";
import { ActionButton, EmptyState, PageHeader, PanelSkeleton, Pill } from "@/components/dashboard";
import { useWishlist } from "@/Hooks/wishlist";
import { useColor } from "@/contexts/color";
import { formatMoney } from "@/lib/format";
import { radius } from "@/lib/theme";
import { useNavigate } from "react-router-dom";

/** GET /wishlist/items · DELETE /wishlist/items/:id/remove · POST /wishlist/items/:id/move-to-cart */
export default function WishlistSection() {
  const { fg, bg, border } = useColor();
  const navigate = useNavigate();
  const { items, loading, fetchItems, remove, moveToCart } = useWishlist();
  useEffect(() => { fetchItems(); }, [fetchItems]);
  return (
    <Box>
      <PageHeader title="Wishlist" subtitle="Items you've saved for later." />
      {loading && !items.length ? <PanelSkeleton height={240} /> : !items.length ? <EmptyState icon={Heart24Regular} title="Your wishlist is empty" body="Tap the heart on any product to save it here." action={<ActionButton onClick={() => navigate("/categories")}>Browse products</ActionButton>} /> : (
        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(3, 1fr)", xl: "repeat(4, 1fr)" } }}>
          {items.map((i) => (
            <Box key={i.id} sx={{ borderRadius: radius[6], border: `1px solid ${border.primary}`, backgroundColor: bg.tertiary, overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <Box onClick={() => navigate(`/products/${i.slug ?? i.product_id}`)} sx={{ aspectRatio: "1", cursor: "pointer", backgroundColor: bg.secondary }}>{i.thumbnail && <Box component="img" src={i.thumbnail} alt={i.name} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />}</Box>
              <Stack gap={0.75} sx={{ p: 1.5, flexGrow: 1 }}>
                <Typography sx={{ fontWeight: 700, fontSize: 14, color: fg.primary }}>{i.name}</Typography>
                <Stack direction="row" gap={1} alignItems="center" flexWrap="wrap"><Typography sx={{ fontWeight: 800 }}>{formatMoney(i.price)}</Typography>{Number(i.discount) > 0 && <Pill tone="success">-{i.discount}%</Pill>}{i.in_stock === false && <Pill tone="danger">Out of stock</Pill>}</Stack>
                <Stack direction="row" gap={1} sx={{ mt: "auto", pt: 1 }}>
                  <ActionButton size="sm" disabled={i.in_stock === false} onClick={() => moveToCart(i.id)} sx={{ flex: 1 }}>Move to cart</ActionButton>
                  <ActionButton size="sm" variant="outline" onClick={() => remove(i.id)}>Remove</ActionButton>
                </Stack>
              </Stack>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}
