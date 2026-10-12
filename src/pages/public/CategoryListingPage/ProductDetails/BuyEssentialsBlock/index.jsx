// @ts-nocheck
import { Stack, Box } from "@mui/material";

import ViewCart from "./ViewCart";
import BuyEssentialsBlockPart7 from "./BuyEssentialsBlockPart7";
import BuyEssentialsBlockPart6 from "./BuyEssentialsBlockPart6";
import Option from "./Option";
import BuyEssentialsBlockPart5 from "./BuyEssentialsBlockPart5";
import FreeShipping from "./FreeShipping";
import BuyEssentialsBlockPart4 from "./BuyEssentialsBlockPart4";
import BuyEssentialsBlockPart3 from "./BuyEssentialsBlockPart3";
import BuyEssentialsBlockPart2 from "./BuyEssentialsBlockPart2";
import BuyEssentialsBlockPart1 from "./BuyEssentialsBlockPart1";
import Featured from "./Featured";

export default function BuyEssentialsBlock({ PRODUCT, addingToCart, bg, border, discount, fg, handleAddToCart, handleCart, handleSelectSize, main, qty, selectedSize, setQty, setWishlisted, wishlisted }) {
  return (
    <Stack gap={1.2}>
      <Featured PRODUCT={PRODUCT} fg={fg} main={main} setWishlisted={setWishlisted} wishlisted={wishlisted} />
    
      <BuyEssentialsBlockPart1 PRODUCT={PRODUCT} fg={fg} />
    
      <BuyEssentialsBlockPart2 bg={bg} border={border} fg={fg} main={main} />
    
      <BuyEssentialsBlockPart3 PRODUCT={PRODUCT} discount={discount} fg={fg} />
    
      <BuyEssentialsBlockPart4 PRODUCT={PRODUCT} main={main} />
    
      <FreeShipping PRODUCT={PRODUCT} main={main} />
    
      <BuyEssentialsBlockPart5 PRODUCT={PRODUCT} />
    
      <Box sx={{ borderTop: `1px solid ${border.primary}`, my: 0.5 }} />
    
      <Option PRODUCT={PRODUCT} border={border} fg={fg} handleSelectSize={handleSelectSize} main={main} selectedSize={selectedSize} />
    
      <BuyEssentialsBlockPart6 PRODUCT={PRODUCT} border={border} qty={qty} setQty={setQty} />
    
      <BuyEssentialsBlockPart7 PRODUCT={PRODUCT} addingToCart={addingToCart} handleAddToCart={handleAddToCart} main={main} />
    
      <ViewCart handleCart={handleCart} main={main} />
    </Stack>
  );
}
