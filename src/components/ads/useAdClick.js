import { useNavigate } from "react-router-dom";
import { useAdsStore } from "@/services/ads/store";

/** Counts the click, then sends the shopper to the campaign's destination. */
export function useAdClick() {
  const navigate = useNavigate();
  return (campaign) => {
    useAdsStore.getState().track(campaign.id, "click");
    const href = campaign.creative.href || "/categories";
    if (/^https?:\/\//i.test(href)) window.open(href, "_blank", "noopener,noreferrer");
    else navigate(href);
  };
}
