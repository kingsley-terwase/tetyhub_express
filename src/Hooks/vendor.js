// @ts-nocheck
import { useCallback, useEffect, useState } from "react";
import axiosInstance from "@/Utils/AxiosInstance";
import { extractList } from "@/lib/marketplace";
import { vendorApi } from "@/services/vendorApi";
import { useNotification } from "@/contexts/notification";

/** Small fetch-on-mount hook shared by every vendor dashboard screen. */
function useVendorQuery(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetcher());
    } catch (e) {
      setError(e?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    load();
  }, [load]);

  return { data, setData, loading, error, refetch: load };
}

export const useVendorOverview = () => useVendorQuery(() => vendorApi.overview());
export const useVendorBookings = () => useVendorQuery(() => vendorApi.bookings());
export const useVendorWallet = () => useVendorQuery(() => vendorApi.wallet());
export const useVendorDisputes = () => useVendorQuery(() => vendorApi.disputes());
export const useVendorVerification = () => useVendorQuery(() => vendorApi.verification());

/** Wraps a mutation with success/error toasts. */
export function useVendorAction() {
  const { success, error } = useNotification();
  const [busy, setBusy] = useState(false);
  const run = async (fn, okMessage) => {
    setBusy(true);
    try {
      const res = await fn();
      if (okMessage) success(okMessage);
      return res;
    } catch (e) {
      error(e?.message || "Action failed");
      return null;
    } finally {
      setBusy(false);
    }
  };
  return { run, busy };
}

/**
 * Live catalogue counts from the real vendor endpoints (GET /vendor/products and
 * GET /vendor/services). Fails quietly — the overview just hides the card if the
 * API is unreachable.
 */
export function useVendorCatalog() {
  const [state, setState] = useState({ loading: true, products: null, services: null });
  useEffect(() => {
    let alive = true;
    const count = async (url) => {
      const res = await axiosInstance.get(url, { params: { limit: 1 } });
      const r = res.data?.result;
      return r?.total ?? r?.pagination?.total ?? extractList(r).length;
    };
    Promise.allSettled([count("/vendor/products"), count("/vendor/services")]).then(([p, sv]) => {
      if (alive) setState({ loading: false, products: p.status === "fulfilled" ? p.value : null, services: sv.status === "fulfilled" ? sv.value : null });
    });
    return () => { alive = false; };
  }, []);
  return state;
}
