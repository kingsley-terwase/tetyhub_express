// @ts-nocheck
import { EmptyState } from "../../../SellerUi";
import { People24Regular } from "@fluentui/react-icons";

export default function CustomerPagePart2State1({ border, fg }) {
  return (
    <EmptyState
      icon={People24Regular}
      title="No customers match"
      subtitle="Adjust your filters or add a new customer."
      fg={fg}
      border={border}
    />
  );
}
