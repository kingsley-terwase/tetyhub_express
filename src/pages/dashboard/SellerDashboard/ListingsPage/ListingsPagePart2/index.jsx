// @ts-nocheck

import ListingsPagePart2State2 from "./ListingsPagePart2State2";
import ListingsPagePart2State1 from "./ListingsPagePart2State1";

export default function ListingsPagePart2({ border, fg, filtered, setDeleting, setEditing, setFormOpen }) {
  return (
    filtered.length === 0 ? (
      <ListingsPagePart2State1 border={border} fg={fg} />
    ) : (
      <ListingsPagePart2State2 border={border} fg={fg} filtered={filtered} setDeleting={setDeleting} setEditing={setEditing} setFormOpen={setFormOpen} />
    )
  );
}
