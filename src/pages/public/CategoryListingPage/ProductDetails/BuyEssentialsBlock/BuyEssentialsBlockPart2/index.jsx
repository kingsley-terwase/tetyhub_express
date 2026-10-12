// @ts-nocheck
import SellerCard from "../../SellerCard";
import { MOCK_SELLER_INFO } from "../../data";

export default function BuyEssentialsBlockPart2({ bg, border, fg, main }) {
  return (
    <SellerCard
      info={MOCK_SELLER_INFO}
      border={border}
      fg={fg}
      main={main}
      bg={bg}
    />
  );
}
