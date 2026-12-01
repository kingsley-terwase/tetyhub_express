import { useEffect, useMemo } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useCatalogMeta, useProductList } from "@/Hooks/catalog";
import { findCategory, paths } from "@/lib/slug";

export const PER_PAGE = 24;
export const SORTS = [
  { id: "relevance", label: "Relevance" },
  { id: "priceAsc", label: "Price: low to high" },
  { id: "priceDesc", label: "Price: high to low" },
  { id: "rating", label: "Top rated" },
  { id: "discount", label: "Biggest discount" },
];
const COMPARE = {
  relevance: () => 0,
  priceAsc: (a, b) => a.price - b.price,
  priceDesc: (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
  discount: (a, b) => (b.discount ?? 0) - (a.discount ?? 0),
};

/** Everything the category page needs: URL ↔ state, data, client-side sort/price filter. */
export function useCategoryPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const meta = useCatalogMeta();
  const category = findCategory(meta.categories, slug);
  const subSlug = params.get("subcategory");
  const subs = useMemo(() => meta.subcategories.filter((s) => category && String(s.category_id) === String(category.id)), [meta.subcategories, category]);
  const subcategory = subs.find((s) => s.slug === subSlug) ?? null;
  const page = Math.max(1, Number(params.get("page")) || 1);
  const sort = params.get("sort") || "relevance";
  const maxPrice = Number(params.get("max")) || 0;
  const q = params.get("q") || "";

  // Canonicalise legacy URLs like /category/1 → /category/phones-tablets
  useEffect(() => {
    if (category && slug !== paths.category(category).replace("/category/", "")) navigate(`${paths.category(category)}${window.location.search}`, { replace: true });
  }, [category, slug, navigate]);

  const list = useProductList({ category_id: category?.id, subcategory_id: subcategory?.id, q: q || undefined, limit: PER_PAGE, offset: (page - 1) * PER_PAGE }, Boolean(category) || meta.loading === false);
  const products = useMemo(() => list.products.filter((p) => !maxPrice || p.price <= maxPrice).sort(COMPARE[sort]), [list.products, maxPrice, sort]);
  const set = (patch) => { const next = new URLSearchParams(params); Object.entries(patch).forEach(([k, v]) => (v === null || v === "" || v === undefined ? next.delete(k) : next.set(k, v))); if (!("page" in patch)) next.delete("page"); setParams(next, { replace: false }); };
  const priceCeiling = Math.max(0, ...list.products.map((p) => p.price));

  return { slug, category, subs, subcategory, loadingMeta: meta.loading, notFound: !meta.loading && !category && Boolean(slug), list, products, page, sort, maxPrice, priceCeiling, q, set, totalPages: list.pagination?.total_pages || (list.pagination?.total ? Math.ceil(list.pagination.total / PER_PAGE) : 1) };
}
