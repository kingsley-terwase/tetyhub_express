// @ts-nocheck
import { SectionCard } from "../../../SellerUi";

import CustomerPagePart2State2Part2 from "./CustomerPagePart2State2Part2";
import CustomerPagePart2State2Part1 from "./CustomerPagePart2State2Part1";

export default function CustomerPagePart2State2({ border, fg, filtered, goToMessage, setViewing }) {
  return (
    <SectionCard noPadding border={border}>
      <CustomerPagePart2State2Part1 border={border} fg={fg} filtered={filtered} goToMessage={goToMessage} setViewing={setViewing} />
    
      <CustomerPagePart2State2Part2 border={border} fg={fg} filtered={filtered} goToMessage={goToMessage} setViewing={setViewing} />
    </SectionCard>
  );
}
