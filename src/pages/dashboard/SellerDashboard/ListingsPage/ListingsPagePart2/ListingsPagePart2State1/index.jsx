// @ts-nocheck
import { EmptyState } from "../../../SellerUi";
import { Box24Regular } from "@fluentui/react-icons";

export default function ListingsPagePart2State1({ border, fg }) {
  return (
    <EmptyState
      icon={Box24Regular}
      title="No listings match that filter"
      subtitle="Try a different filter or add your first listing to get started."
      fg={fg}
      border={border}
    />
  );
}
