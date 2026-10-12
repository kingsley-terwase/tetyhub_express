// @ts-nocheck
import { SectionCard } from "../../../SellerUi";

import MobileCards from "./MobileCards";
import DesktopTable from "./DesktopTable";

export default function ListingsPagePart2State2({ border, fg, filtered, setDeleting, setEditing, setFormOpen }) {
  return (
    <SectionCard noPadding border={border}>
      {/* Desktop table */}
      <DesktopTable border={border} fg={fg} filtered={filtered} setDeleting={setDeleting} setEditing={setEditing} setFormOpen={setFormOpen} />
    
      {/* Mobile cards */}
      <MobileCards border={border} fg={fg} filtered={filtered} setDeleting={setDeleting} setEditing={setEditing} setFormOpen={setFormOpen} />
    </SectionCard>
  );
}
