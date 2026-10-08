// @ts-nocheck
// Adjust these three import paths to match where these live in your project
// (copied from your auth hooks file, which sits next to this one).
import { useCallback, useEffect, useState } from "react";
import axiosInstance from "../Utils/AxiosInstance";
import { getErrorMessage } from "../Utils/Msg";
import { useNotification } from "@/contexts/notification";

function toFormData(payload) {
    const params = new URLSearchParams();
    Object.entries(payload).forEach(([key, value]) => {
        if (value !== undefined && value !== null) params.append(key, value);
    });
    return params;
}
const formHeaders = { headers: { "Content-Type": "application/x-www-form-urlencoded" } };

// Only accept a response as "the cart" if it actually looks like one.
// The add/update/remove endpoints may return a different shape, and
// blindly overwriting the cart with that shape is what used to blank the page.
const looksLikeCart = (result) => result && Array.isArray(result.items);

// GET /cart/items is paginated (offset/limit).
const CART_PAGE_SIZE = 10;
const MAX_CART_PAGES = 20; // safety cap: 200 items

// ---------------------------------------------------------------------------
// Shared cart state.
//
// Every earlier version of this hook gave each caller its own useState, so
// the Header's cart and the product page's cart were two unrelated
// variables — adding an item never touched the Header's copy, which is why
// the badge never moved. This module-level store is shared by every
// component that calls useCart(), the same way useAuthStore is shared.
// Swap this block for a zustand store if you want it to match useAuthStore
// exactly; the hook's return shape below stays the same either way.
// ---------------------------------------------------------------------------
let cartState = { cart: null, loading: false };
const listeners = new Set();

function setCartState(patch) {
    cartState = { ...cartState, ...patch };
    listeners.forEach((listener) => listener(cartState));
}

// Call this on logout so the badge clears immediately, instead of waiting
// for the next fetch to notice the user is signed out.
export function clearCartState() {
    setCartState({ cart: null, loading: false });
}

export const useCart = () => {
    const [state, setState] = useState(cartState);

    useEffect(() => {
        // In case cartState changed between render and this effect running.
        setState(cartState);
        listeners.add(setState);
        return () => listeners.delete(setState);
    }, []);

    const { cart, loading } = state;
    const { success: notifySuccess, error: notifyError } = useNotification();

    const addToCart = useCallback(async (productId, quantity = 1, variantId) => {
        setCartState({ loading: true });
        try {
            const payload = { product_id: productId, quantity };
            if (variantId) payload.variant_id = variantId;

            const response = await axiosInstance.post(
                "/cart/items/add",
                toFormData(payload),
                formHeaders
            );
            const { result, success, message } = response.data;
            console.log("addToCart response:", result, success, message);

            if (!success) {
                notifyError(message || "Could not add item to cart");
                setCartState({ loading: false });
                return { success: false, message };
            }

            if (looksLikeCart(result)) setCartState({ cart: result, loading: false });
            else setCartState({ loading: false });
            notifySuccess(message || "Item added to cart");
            return { success: true, result };
        } catch (error) {
            console.error("addToCart failed:", error.response?.status, error.response?.data);
            const errorMessage = getErrorMessage(error, "Could not add item to cart");
            notifyError(errorMessage);
            setCartState({ loading: false });
            return { success: false, message: errorMessage };
        }
    }, [notifySuccess, notifyError]);

    const updateCartItem = useCallback(async (productId, quantity, variantId) => {
        setCartState({ loading: true });
        try {
            const payload = { product_id: productId, quantity };
            if (variantId) payload.variant_id = variantId;

            const response = await axiosInstance.patch(
                "/cart/items/update",
                toFormData(payload),
                formHeaders
            );
            const { result, success, message } = response.data;

            if (!success) {
                notifyError(message || "Could not update cart");
                setCartState({ loading: false });
                return { success: false, message };
            }

            if (looksLikeCart(result)) setCartState({ cart: result, loading: false });
            else setCartState({ loading: false });
            return { success: true, result };
        } catch (error) {
            console.error("updateCartItem failed:", error.response?.status, error.response?.data);
            const errorMessage = getErrorMessage(error, "Could not update cart");
            notifyError(errorMessage);
            setCartState({ loading: false });
            return { success: false, message: errorMessage };
        }
    }, [notifyError]);

    const removeFromCart = useCallback(async (cartItemId) => {
        setCartState({ loading: true });
        try {
            const response = await axiosInstance.delete(`/cart/items/remove/${cartItemId}`);
            const { result, success, message } = response.data;

            if (!success) {
                notifyError(message || "Could not remove item from cart");
                setCartState({ loading: false });
                return { success: false, message };
            }

            if (looksLikeCart(result)) setCartState({ cart: result, loading: false });
            else setCartState({ loading: false });
            notifySuccess(message || "Item removed from cart");
            return { success: true, result };
        } catch (error) {
            console.error("removeFromCart failed:", error.response?.status, error.response?.data);
            const errorMessage = getErrorMessage(error, "Could not remove item from cart");
            notifyError(errorMessage);
            setCartState({ loading: false });
            return { success: false, message: errorMessage };
        }
    }, [notifySuccess, notifyError]);

    // Loads the user's cart from GET /cart/items?offset=0&limit=10, paging
    // through it (10 at a time) so carts over 10 items aren't cut off.
    // Use this everywhere you just need "what's in the cart" — the Header
    // badge, the cart page, etc.
    // options.silent -> don't show an error toast (caller shows its own UI)
    const fetchCart = useCallback(async (options = {}) => {
        const { silent = false } = options || {};
        setCartState({ loading: true });
        try {
            let offset = 0;
            let allItems = [];
            let first = null;

            for (let page = 0; page < MAX_CART_PAGES; page++) {
                const response = await axiosInstance.get("/cart/items", {
                    params: { offset, limit: CART_PAGE_SIZE },
                });
                const { result, success, message } = response.data;
                 console.log("fetchCart response:", result, success, message);
                if (!success) {
                    if (!silent) notifyError(message || "Could not load your cart");
                    setCartState({ loading: false });
                    return { success: false, message };
                }

                if (!first) first = result;
                const batch = Array.isArray(result?.items) ? result.items : [];
                allItems = allItems.concat(batch);

                if (batch.length < CART_PAGE_SIZE) break;
                offset += CART_PAGE_SIZE;
            }

            const merged = { ...(first || {}), items: allItems };
            setCartState({ cart: merged, loading: false });
            return { success: true, result: merged };
        } catch (error) {
            console.error(
                "fetchCart failed:",
                error.response?.status,
                JSON.stringify(error.response?.data, null, 2)
            );
            const errorMessage = getErrorMessage(error, "Could not load your cart");
            if (!silent) notifyError(errorMessage);
            setCartState({ loading: false });
            return { success: false, message: errorMessage };
        }
    }, [notifyError]);

    // Checkout preview (fees, shipping, totals) — use this on the CHECKOUT
    // page, not for the badge or the plain cart page. It needs delivery
    // details; pass them via options.params if the backend asks for them.
    // options.silent -> don't show an error toast
    const fetchCheckoutPreview = useCallback(async (options = {}) => {
        const { silent = false, params } = options || {};
        setCartState({ loading: true });
        try {
            const response = await axiosInstance.get("/cart/preview-checkout", { params });
            const { result, success, message } = response.data;

            if (!success) {
                if (!silent) notifyError(message || "Could not load checkout preview");
                setCartState({ loading: false });
                return { success: false, message };
            }

            setCartState({ cart: result, loading: false });
            return { success: true, result };
        } catch (error) {
            console.error(
                "preview-checkout failed:",
                error.response?.status,
                JSON.stringify(error.response?.data, null, 2)
            );
            const errorMessage = getErrorMessage(error, "Could not load checkout preview");
            if (!silent) notifyError(errorMessage);
            setCartState({ loading: false });
            return { success: false, message: errorMessage };
        }
    }, [notifyError]);

    const checkout = useCallback(async (orderDetails) => {
        // orderDetails: { firstname, lastname, phone_one, phone_two?, address, city,
        //   state, country, zip_code, note?, email, gateway, expected_currency, expected_total }
        setCartState({ loading: true });
        try {
            const response = await axiosInstance.post(
                "/cart/checkout",
                toFormData(orderDetails),
                formHeaders
            );
            const { result, success, message } = response.data;

            if (!success) {
                notifyError(message || "Checkout failed");
                setCartState({ loading: false });
                return { success: false, message };
            }

            notifySuccess(message || "Order placed successfully");
            clearCartState(); // order placed — the cart is empty now
            return { success: true, result };
        } catch (error) {
            console.error("checkout failed:", error.response?.status, error.response?.data);
            const errorMessage = getErrorMessage(error, "Checkout failed");
            notifyError(errorMessage);
            setCartState({ loading: false });
            return { success: false, message: errorMessage };
        }
    }, [notifySuccess, notifyError]);

    // Line-item count (distinct products in the cart), not total quantity —
    // this is what the header badge shows.
    const lineItemCount = cart?.items?.length ?? 0;

    return {
        cart,
        loading,
        lineItemCount,
        addToCart,
        updateCartItem,
        removeFromCart,
        fetchCart,
        fetchCheckoutPreview,
        checkout,
    };
};