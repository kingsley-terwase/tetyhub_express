import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Star24Filled } from "@fluentui/react-icons";
import { PillTabs } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";

const TABS = [{ id: "about", label: "About" }, { id: "reviews", label: "Reviews" }];

function Review({ r }) {
  const { bg, fg } = useColor();
  return (
    <Box sx={{ p: 2.5, borderRadius: radius[6], backgroundColor: bg.secondary }}>
      <Stack direction="row" alignItems="center" gap={1.25}>
        <Box sx={{ width: 38, height: 38, borderRadius: "50%", display: "grid", placeItems: "center", fontWeight: 900, color: "#fff", backgroundColor: palette.primary }}>{r.name[0]}</Box>
        <Box sx={{ flexGrow: 1 }}>
          <Typography sx={{ fontWeight: 800, color: fg.primary }}>{r.name}{r.verified && <Box component="span" sx={{ ml: 1, fontSize: 11, color: palette.success }}>✓ Verified booking</Box>}</Typography>
          <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{r.date}</Typography>
        </Box>
        <Stack direction="row">{Array.from({ length: r.rating }).map((_, i) => <Star24Filled key={i} style={{ fontSize: 15, color: palette.accent }} />)}</Stack>
      </Stack>
      <Typography sx={{ mt: 1.5, fontSize: 14.5, lineHeight: 1.65, color: fg.secondary }}>{r.comment}</Typography>
    </Box>
  );
}

/** About + Reviews tabs. */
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
        )) : service.reviews.map((r) => <Review key={r.name} r={r} />)}
      </Stack>
    </Box>
  );
}
