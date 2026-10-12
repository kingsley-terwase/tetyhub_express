// @ts-nocheck
import { Box } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { fadeUp } from "../../../../data";

import ItemRows from "./ItemRows";
import SellerHeaderOnly from "./SellerHeaderOnly";

export default function ItemX({ bg, border, fg, group, main, moveToSaved, pendingId, removeItem, setQty }) {
  return (
    <Box
      key={group.sellerId}
      sx={{
        mb: 3,
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        overflow: "hidden",
        animation: `${fadeUp} 0.4s ease-out both`,
      }}
    >
      {/* seller header (only when the API actually provides a seller) */}
      <SellerHeaderOnly bg={bg} border={border} fg={fg} group={group} main={main} />
    
      {/* item rows */}
      <ItemRows bg={bg} border={border} fg={fg} group={group} main={main} moveToSaved={moveToSaved} pendingId={pendingId} removeItem={removeItem} setQty={setQty} />
    </Box>
  );
}
