// @ts-nocheck
import { useEffect, useMemo, useState } from "react";
import axiosInstance from "@/Utils/AxiosInstance";
import { extractList, normalizeProduct } from "@/lib/marketplace";
import { MOCK_CATEGORIES } from "@/mocks/marketplace";
import { USE_SAMPLE_DATA } from "@/config/platform";

/** GET helper that unwraps the `{ success, result }` envelope and throws on failure. */
export async function apiGet(url, params) {
  const res = await axiosInstance.get(url, { params });
  if (res.data?.success === false) throw new Error(res.data?.message || "Request failed");
  return res.data?.result ?? res.data;
}

/** Categories + subcategories for navigation (GET /categories, GET /subcategories). */
export function useCatalogMeta() {
  const [state, setState] = useState({ loading: true, categories: [], subcategories: [] });
  useEffect(() => {
    let alive = true;
    Promise.allSettled([apiGet("/categories", { limit: 100, offset: 0 }), apiGet("/subcategories", { limit: 200, offset: 0 })]).then(([c, s]) => {
      if (!alive) return;
      const categories = c.status === "fulfilled" ? extractList(c.value) : [];
      setState({
        loading: false,
        categories: (categories.length ? categories : USE_SAMPLE_DATA ? MOCK_CATEGORIES : []).filter((x) => x.status !== false),
        subcategories: s.status === "fulfilled" ? extractList(s.value).filter((x) => x.status !== false) : [],
      });
    });
    return () => { alive = false; };
  }, []);
  return state;
}

/**
 * Paged product list (GET /products or /products/search when filters are present).
 * `params` is memoised on its JSON so callers can pass a fresh object every render.
 */
export function useProductList(params, enabled = true) {
  const key = JSON.stringify(params);
  const [state, setState] = useState({ loading: true, products: [], pagination: null, error: null });
  useEffect(() => {
    if (!enabled) return undefined;
    let alive = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    const filtered = Object.values(params).some((v) => v !== undefined && v !== "" && v !== null) && Object.keys(params).some((k) => !["limit", "offset"].includes(k));
    apiGet(filtered ? "/products/search" : "/products", params)
      .then((result) => { if (alive) setState({ loading: false, products: extractList(result).map(normalizeProduct), pagination: result?.pagination ?? { total: result?.total, total_pages: result?.total_pages }, error: null }); })
      .catch((e) => { if (alive) setState({ loading: false, products: [], pagination: null, error: e.message }); });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled]);
  return useMemo(() => state, [state]);
}
