// @ts-nocheck

import FlaggedX from "./FlaggedX";
import FlaggedState1 from "./FlaggedState1";

export default function Flagged({ border, fg, filtered, main, setStatus, tab }) {
  return (
    filtered.length === 0 ? (
      <FlaggedState1 tab={tab} />
    ) : (
      <FlaggedX border={border} fg={fg} filtered={filtered} main={main} setStatus={setStatus} />
    )
  );
}
