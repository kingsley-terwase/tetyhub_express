// @ts-nocheck
export function toFormData(payload) {
    const params = new URLSearchParams();
    Object.entries(payload).forEach(([key, value]) => {
        if (value !== undefined && value !== null) params.append(key, value);
    });
    return params;
}

export const formHeaders = { headers: { "Content-Type": "application/x-www-form-urlencoded" } };

// Only accept a response as "the cart" if it actually looks like one.
// The add/update/remove endpoints may return a different shape, and
// blindly overwriting the cart with that shape is what used to blank the page.
export const looksLikeCart = (result) => result && Array.isArray(result.items);

// GET /cart/items is paginated (offset/limit).
export const CART_PAGE_SIZE = 10;

export const MAX_CART_PAGES = 20;

 // safety cap: 200 items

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
export let cartState = { cart: null, loading: false };

export const listeners = new Set();

export function setCartState(patch) {
    cartState = { ...cartState, ...patch };
    listeners.forEach((listener) => listener(cartState));
}

// Call this on logout so the badge clears immediately, instead of waiting
// for the next fetch to notice the user is signed out.
export function clearCartState() {
    setCartState({ cart: null, loading: false });
}
