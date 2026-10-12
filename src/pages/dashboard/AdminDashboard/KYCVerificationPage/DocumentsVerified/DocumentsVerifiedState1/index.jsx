// @ts-nocheck
import { SectionCard, EmptyState } from "../../../data";
import { DocumentText24Regular } from "@fluentui/react-icons";

export default function DocumentsVerifiedState1({ tab }) {
  return (
    <SectionCard>
      <EmptyState
        icon={DocumentText24Regular}
        title={`No ${tab} applicants`}
        subtitle="Nothing waiting in this view."
      />
    </SectionCard>
  );
}
