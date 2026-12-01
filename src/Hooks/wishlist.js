// @ts-nocheck
import { useCallback, useState } from "react";
import axiosInstance from "@/Utils/AxiosInstance";
import { useAuthStore } from "@/store/auth";
import { useNotification } from "@/contexts/notification";
import { getErrorMessage } from "@/Utils/Msg";
import { extractList } from "@/lib/marketplace";

/**
 * Wishlist (Postman: "Wishlist" folder).
 *   POST   /wishlist/items/add/:product_id
 *   GET    /wishlist/items
 *   DELETE /wishlist/items/:item_id/remove
 *   POST   /wishlist/items/:item_id/move-to-cart
 */
export function useWishlist() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { success, error } = useNotification();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchItems = useCallback(async () => {
    if (!isAuthenticated) return [];
    setLoading(true);
    try {
      const res = await axiosInstance.get("/wishlist/items");
      const list = extractList(res.data?.result);
      setItems(list);
      return list;
    } catch { return []; } finally { setLoading(false); }
  }, [isAuthenticated]);

  const add = useCallback(async (productId) => {
    try { const res = await axiosInstance.post(`/wishlist/items/add/${productId}`); success(res.data?.message || "Saved to your wishlist"); return true; }
    catch (e) { error(getErrorMessage(e, "Could not save to wishlist")); return false; }
  }, [success, error]);

  const remove = useCallback(async (itemId) => {
    try { await axiosInstance.delete(`/wishlist/items/${itemId}/remove`); setItems((l) => l.filter((i) => i.id !== itemId)); return true; }
    catch (e) { error(getErrorMessage(e, "Could not remove item")); return false; }
  }, [error]);

  const moveToCart = useCallback(async (itemId) => {
    try { const res = await axiosInstance.post(`/wishlist/items/${itemId}/move-to-cart`); setItems((l) => l.filter((i) => i.id !== itemId)); success(res.data?.message || "Moved to cart"); return true; }
    catch (e) { error(getErrorMessage(e, "Could not move to cart")); return false; }
  }, [success, error]);

  return { items, loading, fetchItems, add, remove, moveToCart };
}
