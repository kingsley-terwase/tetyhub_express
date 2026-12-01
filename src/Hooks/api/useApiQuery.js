// @ts-nocheck
import { useQuery } from "@tanstack/react-query";
import { getErrorMessage } from "@/Utils/Msg";

/**
 * Cached read. `key` may be a string or array; pass `enabled:false` to defer.
 * Returns `{ data, loading, fetching, error, refetch }` (`loading` = first load only).
 */
export function useApiQuery(key, fetcher, options = {}) {
  const q = useQuery({ queryKey: Array.isArray(key) ? key : [key], queryFn: fetcher, ...options });
  return {
    data: q.data,
    loading: q.isLoading,
    fetching: q.isFetching,
    error: q.error ? getErrorMessage(q.error, "Could not load this right now") : null,
    refetch: q.refetch,
  };
}
