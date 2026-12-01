// @ts-nocheck
import { useEffect, useState } from "react";
import { apiGet } from "./catalog";
import { extractList } from "@/lib/marketplace";
import { normalizeService } from "@/lib/services";
import { MOCK_SERVICES } from "@/mocks/marketplace";
import { USE_SAMPLE_DATA } from "@/config/platform";

/** Public services list — GET /services. Sample data is only used when VITE_USE_SAMPLE_DATA=true. */
export function useServices(params = { limit: 100, offset: 0 }) {
  const key = JSON.stringify(params);
  const [state, setState] = useState({ loading: true, services: [], error: null });
  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, loading: true }));
    apiGet("/services", params)
      .then((r) => { if (alive) { const list = extractList(r).map(normalizeService); setState({ loading: false, services: list.length || !USE_SAMPLE_DATA ? list : MOCK_SERVICES, error: null }); } })
      .catch((e) => { if (alive) setState({ loading: false, services: USE_SAMPLE_DATA ? MOCK_SERVICES : [], error: e.message }); });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return state;
}

/** One service — GET /service/view/:id. */
export function useServiceDetail(id) {
  const [state, setState] = useState({ loading: true, service: null, notFound: false });
  useEffect(() => {
    let alive = true;
    setState({ loading: true, service: null, notFound: false });
    apiGet(`/service/view/${id}`)
      .then((r) => { const raw = r?.service ?? r?.data ?? r; if (alive) setState(raw?.id ? { loading: false, service: normalizeService(raw), notFound: false } : { loading: false, service: null, notFound: true }); })
      .catch(() => { const mock = USE_SAMPLE_DATA ? MOCK_SERVICES.find((s) => String(s.id) === String(id)) : null; if (alive) setState({ loading: false, service: mock ?? null, notFound: !mock }); });
    return () => { alive = false; };
  }, [id]);
  return state;
}
