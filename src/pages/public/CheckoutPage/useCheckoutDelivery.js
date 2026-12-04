// @ts-nocheck
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_SHIPPING_CATEGORY, FALLBACK_SHIPPING_CATEGORIES, SHIPPING_QUOTE_TTL_MS, shippingApi } from "@/services/api";
import { useShippingCategories } from "@/Hooks/vendorAccount";
import { getErrorMessage } from "@/Utils/Msg";

const defaultOption = (p) => p.options?.find((o) => o.quote_id === p.default_quote_id) ?? p.options?.find((o) => o.selected_by_default) ?? p.options?.[0];
// quote_ids change on every rates request, a courier + service type does not — that is how a choice survives a refresh.
const sig = (o) => `${o.courier_id}|${o.service_type}`;

/**
 * Courier quotes for checkout (its own step).
 *  1. POST /cart/shipping-rates/:vendorId for every seller in the cart (bulk /cart/shipping-rates if vendor ids are unknown)
 *  2. the buyer picks one quote per package (cheapest/default pre-selected)
 *  3. GET /cart/preview-checkout?shipping_quote_ids=… keeps the totals honest
 *
 * Quote ids expire within seconds, so everything funnels through `refresh()`:
 *  - runs when the step opens, on a timer while the buyer is choosing (`live`), and on demand ("Refresh rates")
 *  - the placing-order flow calls it right before checkout and uses the quote ids / total it returns
 *  - a 409 from preview-checkout re-requests the rates once and retries
 * The buyer's courier choice is kept across refreshes (matched by courier + service type).
 */
export function useCheckoutDelivery({ items, contact, active, live, fetchCheckoutPreview }) {
  const [state, setState] = useState({ loading: false, refreshing: false, error: "", packages: [], fetchedAt: 0 });
  const [selected, setSelected] = useState({});
  // null until a product turns out to have no ShipBubble category; then we quote with a general one.
  const [categoryId, setCategoryId] = useState(null);
  const { data: fetched } = useShippingCategories();
  const categories = Array.isArray(fetched) && fetched.length ? fetched : FALLBACK_SHIPPING_CATEGORIES;

  const hasItems = items.length > 0;
  const vendorIds = useMemo(() => [...new Set(items.map((i) => i.vendorId).filter((v) => v != null))], [items]);
  const vendorKey = vendorIds.join(",");
  const sellerNames = useMemo(() => Object.fromEntries(items.filter((i) => i.vendorId != null && i.sellerName).map((i) => [i.vendorId, i.sellerName])), [items]);
  const addressKey = [contact.firstname, contact.lastname, contact.email, contact.phone_one, contact.address, contact.city, contact.state, contact.country].join("|");

  const sigRef = useRef({}); // package_group_key -> courier signature the buyer chose
  const packagesRef = useRef([]);
  const inflight = useRef(null);
  const latest = useRef({});
  latest.current = { contact, categoryId, vendorIds, hasItems, fetchCheckoutPreview };

  /** Requests fresh rates for every seller; returns the merged packages. */
  const requestRates = async () => {
    const { contact: c, categoryId: cat, vendorIds: vids } = latest.current;
    const body = { firstname: c.firstname, lastname: c.lastname, email: c.email, phone_one: c.phone_one, address: c.address, city: c.city, state: c.state, country: c.country, ...(cat ? { category_id: cat } : {}) };
    if (!vids.length) return (await shippingApi.rates(body))?.packages ?? [];
    const results = await Promise.all(vids.map((id) => shippingApi.ratesForVendor(id, body)));
    return results.flatMap((r) => (r?.packages ?? []).map((p) => ({ ...p, vendor_id: p.vendor_id ?? r.vendor_id })));
  };

  /** Keeps the buyer's courier where it still exists, otherwise falls back to the default quote. */
  const chooseQuotes = (packages) => {
    const next = {};
    packages.forEach((p) => {
      const kept = p.options?.find((o) => sig(o) === sigRef.current[p.package_group_key]);
      const o = kept ?? defaultOption(p);
      if (o) { next[p.package_group_key] = o.quote_id; sigRef.current[p.package_group_key] = sig(o); }
    });
    return next;
  };

  /**
   * Fresh rates → fresh selection → fresh preview, in one go.
   * `background: true` keeps the options on screen instead of showing skeletons.
   * Resolves { success, quoteIds, preview, message }.
   */
  const refresh = useCallback(({ background = false } = {}) => {
    if (inflight.current) return inflight.current;
    const run = async () => {
      if (!latest.current.hasItems) { setState({ loading: false, refreshing: false, error: "", packages: [], fetchedAt: Date.now() }); return { success: true, quoteIds: [], preview: null }; }
      setState((s) => ({ ...s, loading: !background, refreshing: background, error: "" }));
      try {
        let attempt = 0;
        for (;;) {
          const packages = await requestRates();
          const next = chooseQuotes(packages);
          const quoteIds = Object.values(next).filter(Boolean);
          packagesRef.current = packages;
          setSelected(next);
          setState({ loading: false, refreshing: false, error: "", packages, fetchedAt: Date.now() });
          if (!quoteIds.length) return { success: true, quoteIds, preview: null };
          const res = await latest.current.fetchCheckoutPreview({ silent: true, params: { shipping_quote_ids: quoteIds.join(",") } });
          if (res?.success) return { success: true, quoteIds, preview: res.result };
          // 409 = the quotes expired between the two calls: request them again, once.
          if (res?.status === 409 && attempt++ < 1) continue;
          throw new Error(res?.message || "We couldn't confirm the delivery price.");
        }
      } catch (e) {
        // "A ShipBubble category is missing from a shippable product" → retry once with a general category.
        if (!latest.current.categoryId && /category/i.test(getErrorMessage(e, ""))) {
          setCategoryId(DEFAULT_SHIPPING_CATEGORY);
          setState((s) => ({ ...s, loading: true, refreshing: false }));
          return { success: false, quoteIds: [], preview: null, message: "retrying", retrying: true };
        }
        const message = getErrorMessage(e, "We couldn't get delivery options for this address.");
        // A failed background refresh keeps the last good options on screen; the next order attempt refreshes again anyway.
        setState((s) => (background && s.packages.length ? { ...s, refreshing: false } : { loading: false, refreshing: false, error: message, packages: [], fetchedAt: 0 }));
        return { success: false, quoteIds: [], preview: null, message };
      }
    };
    inflight.current = run().finally(() => { inflight.current = null; });
    return inflight.current;
  }, []);

  // Step opens / address, sellers or category change → quote again.
  useEffect(() => { if (active) refresh(); }, [active, hasItems, addressKey, vendorKey, categoryId, refresh]);

  // Quotes expire within seconds: while the buyer is choosing a courier, quietly renew them.
  useEffect(() => {
    if (!live || !state.fetchedAt) return undefined;
    const wait = Math.max(1000, state.fetchedAt + SHIPPING_QUOTE_TTL_MS - Date.now());
    const t = setTimeout(() => { if (typeof document === "undefined" || !document.hidden) refresh({ background: true }); }, wait);
    return () => clearTimeout(t);
  }, [live, state.fetchedAt, refresh]);

  // Coming back to a tab that sat in the background → everything shown is probably expired.
  useEffect(() => {
    if (!live) return undefined;
    const onVisible = () => { if (!document.hidden && Date.now() - state.fetchedAt > SHIPPING_QUOTE_TTL_MS) refresh({ background: true }); };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [live, state.fetchedAt, refresh]);

  const pick = (key, quoteId) => {
    const o = packagesRef.current.find((p) => p.package_group_key === key)?.options?.find((x) => x.quote_id === quoteId);
    if (o) sigRef.current[key] = sig(o);
    setSelected((s) => ({ ...s, [key]: quoteId }));
  };

  const quoteIds = useMemo(() => Object.values(selected).filter(Boolean), [selected]);

  // Totals follow the courier the buyer just picked (the quotes were fetched moments ago; refresh() handles the rest).
  const quoteKey = quoteIds.join(",");
  const lastPreviewed = useRef("");
  useEffect(() => {
    if (!active || !quoteKey || state.loading || state.refreshing) return;
    if (lastPreviewed.current === quoteKey) return;
    lastPreviewed.current = quoteKey;
    latest.current.fetchCheckoutPreview({ silent: true, params: { shipping_quote_ids: quoteKey } }).then((res) => { if (res?.status === 409) refresh({ background: true }); });
  }, [active, quoteKey, state.loading, state.refreshing, refresh]);
  // refresh() already previews its own ids, so remember them to avoid a duplicate call.
  useEffect(() => { if (state.fetchedAt) lastPreviewed.current = quoteKey; }, [state.fetchedAt]); // eslint-disable-line react-hooks/exhaustive-deps

  const complete = Boolean(active) && !state.loading && !state.error && (!hasItems || (state.packages.length > 0 && state.packages.every((p) => selected[p.package_group_key])));

  return { ...state, selected, quoteIds, complete, categories, categoryId, sellerNames, setCategory: setCategoryId, pick, refresh, retry: () => refresh(), ttlMs: SHIPPING_QUOTE_TTL_MS };
}
