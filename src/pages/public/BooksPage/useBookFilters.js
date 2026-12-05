import { useDeferredValue, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useBooks } from "@/Hooks/books";

/** Search, category, sort and free-only state for the Books shop. */
export function useBookFilters() {
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") || "");
  const [category, setCategory] = useState(params.get("category") || "all");
  const [sort, setSort] = useState("newest");
  const [free, setFree] = useState(false);
  const search = useDeferredValue(query);
  const res = useBooks({ search, category, sort, free, limit: 60 });
  return { query, setQuery, category, setCategory, sort, setSort, free, setFree, books: res.data?.data || [], total: res.data?.total ?? 0, loading: res.isLoading };
}
