// @ts-nocheck
import { Box } from "@mui/material";

import SavedForLater from "./SavedForLater";
import Item from "./Item";
import YouReSaving from "./YouReSaving";

export default function LeftCartItems({ bg, border, fg, grouped, main, moveToCart, moveToSaved, pendingId, removeItem, removeSaved, saved, savingsTotal, setQty }) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <YouReSaving fg={fg} main={main} savingsTotal={savingsTotal} />
    
      <Item bg={bg} border={border} fg={fg} grouped={grouped} main={main} moveToSaved={moveToSaved} pendingId={pendingId} removeItem={removeItem} setQty={setQty} />
    
      {/* saved for later */}
      <SavedForLater bg={bg} border={border} fg={fg} main={main} moveToCart={moveToCart} pendingId={pendingId} removeSaved={removeSaved} saved={saved} />
    </Box>
  );
}
