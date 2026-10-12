// @ts-nocheck

import BatchX from "./BatchX";
import BatchState1 from "./BatchState1";

export default function Batch({ border, fg, filteredTx, main, tab }) {
  return (
    tab === "transactions" ? (
      <BatchState1 border={border} fg={fg} filteredTx={filteredTx} />
    ) : (
      <BatchX fg={fg} main={main} />
    )
  );
}
