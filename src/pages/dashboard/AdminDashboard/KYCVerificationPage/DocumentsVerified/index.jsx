// @ts-nocheck

import DocumentsVerifiedX from "./DocumentsVerifiedX";
import DocumentsVerifiedState1 from "./DocumentsVerifiedState1";

export default function DocumentsVerified({ border, fg, filtered, setDocStatus, tab }) {
  return (
    filtered.length === 0 ? (
      <DocumentsVerifiedState1 tab={tab} />
    ) : (
      <DocumentsVerifiedX border={border} fg={fg} filtered={filtered} setDocStatus={setDocStatus} />
    )
  );
}
