// @ts-nocheck
import { Stack } from "@mui/material";

import FreeShippingX from "./FreeShippingX";
import FreeShippingPart1 from "./FreeShippingPart1";

export default function FreeShipping({ bg, border, fg, group, idx, isPending, it, main, moveToSaved, removeItem, setQty }) {
  return (
    <Stack
      key={it.id}
      direction={{ xs: "column", sm: "row" }}
      gap={1.5}
      sx={{
        px: 2,
        py: 2,
        opacity: isPending ? 0.6 : 1,
        pointerEvents: isPending ? "none" : "auto",
        transition: "opacity 0.15s ease",
        borderBottom:
          idx < group.rows.length - 1 ? `1px solid ${border.primary}` : "none",
      }}
    >
      <FreeShippingPart1 bg={bg} it={it} />
    
      <FreeShippingX border={border} fg={fg} it={it} main={main} moveToSaved={moveToSaved} removeItem={removeItem} setQty={setQty} />
    </Stack>
  );
}
