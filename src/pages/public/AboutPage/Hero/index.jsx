import { PageHero } from "@/components/marketing";
import { identity } from "@/config/brand";

/** About page hero — shared animated PageHero, copy lives here. */
export default function Hero() {
  return (
    <PageHero
      eyebrow={`About ${identity.name}`}
      title="One marketplace for"
      accent="everything you need."
      subtitle={`${identity.name} connects buyers, sellers and service professionals across ${identity.country} — with every payment protected until the job is done.`}
    />
  );
}
