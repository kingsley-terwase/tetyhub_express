// @ts-nocheck
import { useParams, useNavigate } from "react-router-dom";
import { useColor } from "@/contexts/color";
import { useTheme, useMediaQuery } from "@mui/material";
import { usePublicProduct, useRelatedProducts } from "@/Hooks/public_products";
import { useCart } from "@/Hooks/cart";
import { useEffect, useState } from "react";
import { mapApiProduct } from "./lib";

/** State, data and handlers for ProductDetailPage. */
export function useProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { bg, fg, border, main } = useColor();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const { product: rawProduct, loading, notFound, fetchProduct } = usePublicProduct();
  const { products: relatedRaw, fetchRelated } = useRelatedProducts();
  const { addToCart, loading: addingToCart } = useCart();

  useEffect(() => {
    if (id) fetchProduct(id);
  }, [id, fetchProduct]);

  useEffect(() => {
    if (id) fetchRelated(id);
  }, [id, fetchRelated]);

  const PRODUCT = rawProduct ? mapApiProduct(rawProduct) : null;

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedVariantId, setSelectedVariantId] = useState(null);
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  // Reset per-product UI state whenever we land on a different product.
  useEffect(() => {
    if (!PRODUCT) return;
    setActiveImage(0);
    setQty(1);
    setWishlisted(false);
    setActiveTab("description");
    if (PRODUCT.hasVariants && PRODUCT.variants.length > 0) {
      setSelectedSize(PRODUCT.sizes[0]);
      setSelectedVariantId(PRODUCT.variants[0].id);
    } else {
      setSelectedSize(null);
      setSelectedVariantId(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [PRODUCT?.id]);

  const handleSelectSize = (size, index) => {
    setSelectedSize(size);
    setSelectedVariantId(PRODUCT.variants[index]?.id ?? null);
  };

  const handleCart = () => {
    navigate("/cart");
  };

  const handleAddToCart = () => {
    if (!PRODUCT) return;
    addToCart(PRODUCT.id, qty, selectedVariantId);
  };

  return { PRODUCT, activeImage, activeTab, addingToCart, bg, border, fg, handleAddToCart, handleCart, handleSelectSize, isDesktop, loading, main, navigate, notFound, qty, rawProduct, relatedRaw, selectedSize, setActiveImage, setActiveTab, setQty, setWishlisted, wishlisted };
}
