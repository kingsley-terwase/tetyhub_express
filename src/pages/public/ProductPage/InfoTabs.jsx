import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { PillTabs } from "@/components/dashboard";
import { Reviews } from "@/components/market";
import { useColor } from "@/contexts/color";
import { radius } from "@/lib/theme";

/** Description · Specifications · Reviews. */
export default function InfoTabs({ product }) {
  const { bg, fg, border } = useColor();
  const [tab, setTab] = useState("description");
  const tabs = [{ id: "description", label: "Description" }, { id: "specs", label: "Specifications" }, { id: "reviews", label: `Reviews (${product.reviews})` }];
  return (
    <Box sx={{ p: { xs: 2.5, md: 4 }, borderRadius: radius[8], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}` }}>
      <PillTabs tabs={tabs} value={tab} onChange={setTab} />
      <Box key={tab} className="th-slide-up" sx={{ mt: 3 }}>
        {tab === "description" && <Typography sx={{ whiteSpace: "pre-line", lineHeight: 1.8, color: fg.secondary }}>{product.description || product.shortDescription || "The seller hasn't added a description yet."}</Typography>}
        {tab === "specs" && (product.specs.length ? (
          <Stack>{product.specs.map(([k, v]) => <Stack key={k} direction="row" sx={{ py: 1.4, borderBottom: `1px solid ${border.secondary}` }}><Typography sx={{ width: 180, fontWeight: 800, color: fg.primary }}>{k}</Typography><Typography sx={{ color: fg.secondary }}>{v}</Typography></Stack>)}</Stack>
        ) : <Typography sx={{ color: fg.secondary }}>No specifications listed.</Typography>)}
        {tab === "reviews" && <Reviews kind="product" id={product.id} />}
      </Box>
    </Box>
  );
}
