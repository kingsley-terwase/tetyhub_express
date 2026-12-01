// @ts-nocheck
import { useCallback, useEffect, useMemo, useState } from "react";
import { shippingApi } from "@/services/api";
import { getErrorMessage } from "@/Utils/Msg";

const defaultQuote = (p) => p.default_quote_id ?? p.options?.find((o) => o.selected_by_default)?.quote_id ?? p.options?.[0]?.quote_id;

/**
 * Courier quotes for checkout.
 *  1. POST /cart/shipping-rates/:vendorId for every seller in the cart (one call each)
 *  2. the buyer picks one quote per package (cheapest/default pre-selected)
 *  3. GET /cart/preview-checkout?shipping_quote_ids=… keeps the totals honest
 * `active` turns it on once the delivery address is saved.
 */
export function useCheckoutDelivery({ items, contact, active, fetchCheckoutPreview }) {
  const [state, setState] = useState({ loading: false, error: "", packages: [] });
  const [selected, setSelected] = useState({});
  const vendorKey = useMemo(() => [...new Set(items.map((i) => i.vendorId).filter(Boolean))].sort().join(","), [items]);
  const addressKey = [contact.firstname, contact.lastname, contact.email, contact.phone_one, contact.address, contact.city, contact.state, contact.country].join("|");

  const load = useCallback(async () => {
    const vendorIds = vendorKey ? vendorKey.split(",") : [];
    if (!vendorIds.length) return setState({ loading: false, error: "", packages: [] });
    setState((s) => ({ ...s, loading: true, error: "" }));
    try {
      const body = { firstname: contact.firstname, lastname: contact.lastname, email: contact.email, phone_one: contact.phone_one, address: contact.address, city: contact.city, state: contact.state, country: contact.country };
      const results = await Promise.all(vendorIds.map((id) => shippingApi.rates(id, body)));
      const packages = results.flatMap((r) => (r?.packages ?? []).map((p) => ({ ...p, vendor_id: r.vendor_id })));
      setSelected(Object.fromEntries(packages.map((p) => [p.package_group_key, defaultQuote(p)])));
      setState({ loading: false, error: "", packages });
    } catch (e) {
      setState({ loading: false, error: getErrorMessage(e, "We couldn't get delivery options for this address."), packages: [] });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vendorKey, addressKey]);

  useEffect(() => { if (active) load(); }, [active, load]);

  const quoteIds = useMemo(() => Object.values(selected).filter(Boolean), [selected]);
  const quoteKey = quoteIds.join(",");

  // Totals follow the selected couriers.
  useEffect(() => {
    if (active && quoteKey) fetchCheckoutPreview({ silent: true, params: { shipping_quote_ids: quoteKey } });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, quoteKey]);

  const complete = Boolean(active) && !state.loading && !state.error && (!vendorKey || (state.packages.length > 0 && state.packages.every((p) => selected[p.package_group_key])));

  return { ...state, selected, quoteIds, complete, pick: (key, quoteId) => setSelected((s) => ({ ...s, [key]: quoteId })), retry: load };
}
