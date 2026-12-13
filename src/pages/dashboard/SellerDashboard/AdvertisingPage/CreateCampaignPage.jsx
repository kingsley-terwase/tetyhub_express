import { useParams } from "react-router-dom";
import CampaignWizard from "@/components/ads/CampaignWizard";
import { useAdCampaign } from "@/Hooks/ads";

const BACK = "/dashboard/seller/advertising";

/** /advertising/new  and  /advertising/:id/edit */
export default function CreateCampaignPage() {
  const { id } = useParams();
  const existing = useAdCampaign(id);
  if (id && !existing) return null;
  return <CampaignWizard key={id ?? "new"} mode="vendor" existing={existing} backPath={BACK} />;
}
