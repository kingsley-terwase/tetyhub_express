import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useServiceDetail as useService } from "@/Hooks/publicServices";
import { paths, parseSlugId } from "@/lib/slug";
import { buildServiceDetail } from "../data";

/** Loads one service; synthesises Basic/Standard/Premium packages when the API has none. Rewrites old URLs to the pretty slug. */
export function useServiceDetailPage() {
  const { slugId } = useParams();
  const navigate = useNavigate();
  const { loading, service, notFound } = useService(parseSlugId(slugId));
  useEffect(() => {
    if (service && !window.location.pathname.endsWith(paths.service(service).replace("/service/", ""))) navigate(paths.service(service), { replace: true });
  }, [service, navigate]);
  const detail = service ? (service.packages?.length ? { ...buildServiceDetail(service), packages: service.packages, aboutSections: service.description ? [{ heading: "About this service", body: service.description }, ...buildServiceDetail(service).aboutSections.slice(1)] : buildServiceDetail(service).aboutSections } : buildServiceDetail(service)) : null;
  return { loading, notFound, service: detail };
}
