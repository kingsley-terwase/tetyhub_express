// @ts-nocheck

import CustomerPagePart2State2 from "./CustomerPagePart2State2";
import CustomerPagePart2State1 from "./CustomerPagePart2State1";

export default function CustomerPagePart2({ border, fg, filtered, goToMessage, setViewing }) {
  return (
    filtered.length === 0 ? (
      <CustomerPagePart2State1 border={border} fg={fg} />
    ) : (
      <CustomerPagePart2State2 border={border} fg={fg} filtered={filtered} goToMessage={goToMessage} setViewing={setViewing} />
    )
  );
}
