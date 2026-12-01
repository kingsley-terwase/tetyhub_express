import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { PillTabs } from "@/components/dashboard";
import { Reviews } from "@/components/market";
import { useColor } from "@/contexts/color";
import { typefaces } from "@/lib/theme";

const TABS = [{ id: "about", label: "About" }, { id: "reviews", label: "Reviews" }];

/** About + live Reviews (GET /services/:id/reviews). */
export default function DetailTabs({ service }) {
  const { fg } = useColor();
  const [tab, setTab] = useState("about");
  return (
    <Box>
      <PillTabs tabs={TABS} value={tab} onChange={setTab} />
      <Stack key={tab} className="th-slide-up" gap={2.5} sx={{ mt: 3 }}>
        {tab === "about" ? service.aboutSections.map((s) => (
          <Box key={s.heading}>
            <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 18, color: fg.primary }}>{s.heading}</Typography>
            <Typography sx={{ mt: 0.75, fontSize: 15, lineHeight: 1.7, color: fg.secondary }}>{s.body}</Typography>
          </Box>
        )) : <Reviews kind="service" id={service.id} />}
      </Stack>
    </Box>
  );
}
