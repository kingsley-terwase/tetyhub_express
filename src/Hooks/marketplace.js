// @ts-nocheck
import { useEffect, useState } from "react";
import axiosInstance from "@/Utils/AxiosInstance";
import { extractList, normalizeProduct } from "@/lib/marketplace";
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "@/mocks/marketplace";

const get = async (url, params) => {
  const res = await axiosInstance.get(url, { params });
  if (!res.data?.success) throw new Error(res.data?.message || "Request failed");
  return res.data.result;
};

/**
 * Landing-page data, loaded in parallel from the real endpoints:
 *   GET /categories · GET /products/featured · GET /products
 * Each call fails quietly (no toast spam on the homepage). If an endpoint
 * returns nothing — e.g. an empty catalogue or the API is offline — that slice
 * falls back to mock data so the storefront never looks empty.
 * `source` tells you which path was taken: "api" | "mixed" | "mock".
 */
export function useMarketplaceHome() {
  const [state, setState] = useState({ loading: true, categories: [], featured: [], products: [], source: "mock" });

  useEffect(() => {
    let alive = true;
    (async () => {
      const [cats, feat, all] = await Promise.allSettled([
        get("/categories", { offset: 0, limit: 30 }),
        get("/products/featured"),
        get("/products", { limit: 48 }),
      ]);
      const pick = (r, mock) => {
        const list = r.status === "fulfilled" ? extractList(r.value) : [];
        return list.length ? { list, live: true } : { list: mock, live: false };
      };
      const c = pick(cats, MOCK_CATEGORIES);
      const f = pick(feat, []);
      const a = pick(all, MOCK_PRODUCTS);
      const products = a.list.map(normalizeProduct);
      const featured = (f.list.length ? f.list : a.list).map(normalizeProduct);
      const live = [c.live, f.live, a.live].filter(Boolean).length;
      if (alive) {
        setState({
          loading: false,
          categories: c.list.filter((x) => x.status !== false),
          featured,
          products,
          source: live === 3 ? "api" : live === 0 ? "mock" : "mixed",
        });
      }
    })();
    return () => { alive = false; };
  }, []);

  return state;
}
