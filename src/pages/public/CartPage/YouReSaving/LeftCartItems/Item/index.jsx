// @ts-nocheck

import ItemX from "./ItemX";

export default function Item({ bg, border, fg, grouped, main, moveToSaved, pendingId, removeItem, setQty }) {
  return (
    grouped.map((group) => (
      <ItemX key={group.sellerId} bg={bg} border={border} fg={fg} group={group} main={main} moveToSaved={moveToSaved} pendingId={pendingId} removeItem={removeItem} setQty={setQty} />
    ))
  );
}
