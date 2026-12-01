import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useServices } from "@/Hooks/publicServices";

export const SORTS = [
  { id: "popular", label: "Most popular" },
  { id: "rating", label: "Top rated" },
  { id: "priceAsc", label: "Price: low to high" },
  { id: "priceDesc", label: "Price: high to low" },
];

const COMPARE = {
  popular: (a, b) => b.completedJobs - a.completedJobs,
  rating: (a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount,
  priceAsc: (a, b) => a.startingPrice - b.startingPrice,
  priceDesc: (a, b) => b.startingPrice - a.startingPrice,
};

/** Filter + sort state for the services listing. `q` and `category` seed from the URL. */
export function useServiceFilters() {
  const [params] = useSearchParams();
  const { services, loading } = useServices();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState(params.get("category") ?? "all");
  const [sort, setSort] = useState("popular");
  const [maxPrice, setMaxPrice] = useState(100000);
  const [minRating, setMinRating] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => (category === "all" || s.category === category) && s.startingPrice <= maxPrice && s.rating >= minRating &&
      (!q || `${s.title} ${s.providerName} ${s.location}`.toLowerCase().includes(q))).sort(COMPARE[sort]);
  }, [services, query, category, sort, maxPrice, minRating]);
  const categories = useMemo(() => [...new Map(services.map((s) => [s.category, s.categoryName ?? s.category])).entries()].filter(([id]) => id).map(([id, label]) => ({ id, label })), [services]);

  const reset = () => { setQuery(""); setCategory("all"); setSort("popular"); setMaxPrice(100000); setMinRating(0); };
  return { loading, categories, query, setQuery, category, setCategory, sort, setSort, maxPrice, setMaxPrice, minRating, setMinRating, results, reset };
}
