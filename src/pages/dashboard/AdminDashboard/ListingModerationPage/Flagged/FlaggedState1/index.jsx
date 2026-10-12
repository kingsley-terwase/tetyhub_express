// @ts-nocheck
import { SectionCard, EmptyState } from "../../../data";
import { ImageMultiple24Regular } from "@fluentui/react-icons";

export default function FlaggedState1({ tab }) {
  return (
    <SectionCard>
      <EmptyState
        icon={ImageMultiple24Regular}
        title={`No ${tab} listings`}
        subtitle="Nothing to review in this view right now."
      />
    </SectionCard>
  );
}
