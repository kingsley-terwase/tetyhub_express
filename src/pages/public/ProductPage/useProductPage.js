import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useCart } from "@/Hooks/cart";
import { apiGet } from "@/Hooks/catalog";
import { useWishlist } from "@/Hooks/wishlist";
import { useAuthStore } from "@/store/auth";
import { extractList, normalizeProduct, normalizeProductDetail } from "@/lib/marketplace";
import { paths, parseSlugId } from "@/lib/slug";

/** Loads one product (+ related) and owns the buy-box state. Old numeric URLs are rewritten to the pretty slug. */
export function useProductPage() {
  const { slugId } = useParams();
  const id = parseSlugId(slugId);
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const wishlist = useWishlist();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const [state, setState] = useState({ loading: true, product: null, related: [], notFound: false });
  const [image, setImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [variantId, setVariantId] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    setState({ loading: true, product: null, related: [], notFound: false });
    setImage(0); setQty(1); setVariantId(null);
    apiGet(`/product/${id}`)
      .then((result) => {
        const raw = result?.product ?? result?.data ?? result;
        if (!alive) return;
        if (!raw?.id) return setState({ loading: false, product: null, related: [], notFound: true });
        const product = normalizeProductDetail(raw);
        setState((s) => ({ ...s, loading: false, product }));
        setVariantId(product.variants[0]?.id ?? null);
        const canonical = paths.product(product);
        if (!window.location.pathname.endsWith(canonical.replace("/products/", ""))) navigate(canonical, { replace: true });
        apiGet(`/products/related/${id}`).then((r) => alive && setState((s) => ({ ...s, related: extractList(r).map(normalizeProduct) }))).catch(() => {});
      })
      .catch(() => alive && setState({ loading: false, product: null, related: [], notFound: true }));
    return () => { alive = false; };
  }, [id, navigate]);

  const requireLogin = useCallback(() => { if (isAuthenticated) return false; navigate("/login"); return true; }, [isAuthenticated, navigate]);
  const add = useCallback(async ({ thenCheckout = false } = {}) => {
    if (!state.product || requireLogin()) return;
    setBusy(true);
    const res = await addToCart(state.product.id, qty, variantId);
    setBusy(false);
    if (res?.success && thenCheckout) navigate("/cart");
  }, [state.product, qty, variantId, addToCart, navigate, requireLogin]);
  const save = useCallback(async () => { if (state.product && !requireLogin()) return wishlist.add(state.product.id); return false; }, [state.product, wishlist, requireLogin]);

  return { ...state, id, image, setImage, qty, setQty, variantId, setVariantId, busy, add, save };
}
