// @ts-nocheck

import FreeShipping from "./FreeShipping";

export default function ItemRows({ bg, border, fg, group, main, moveToSaved, pendingId, removeItem, setQty }) {
  return (
    group.rows.map((it, idx) => {
      const isPending = pendingId === it.id;
      return (
        <FreeShipping key={it.id} bg={bg} border={border} fg={fg} group={group} idx={idx} isPending={isPending} it={it} main={main} moveToSaved={moveToSaved} removeItem={removeItem} setQty={setQty} />
      );
    })
  );
}
