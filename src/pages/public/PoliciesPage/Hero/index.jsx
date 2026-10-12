import { PageHero } from "@/components/marketing";
import { LAST_UPDATED } from "../data";

/** Policies hero. */
export default function Hero() {
  return (
    <PageHero
      eyebrow="Legal & trust"
      title="Clear rules,"
      accent="fair for everyone."
      subtitle={`Terms, privacy and refund policies in plain language. Last updated ${LAST_UPDATED}.`}
    />
  );
}
