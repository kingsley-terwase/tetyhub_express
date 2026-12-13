import { Pill } from "@/components/dashboard";
import { STATUS_META } from "@/services/ads/status";

export default function CampaignStatusPill({ status }) {
  const m = STATUS_META[status] ?? STATUS_META.draft;
  return <Pill tone={m.tone} dot>{m.label}</Pill>;
}
