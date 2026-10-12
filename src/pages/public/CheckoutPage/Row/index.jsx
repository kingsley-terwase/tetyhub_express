// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";

// Fixed: `label` used to render inside a <Typography> (a <p>), but a Stack
// (a <div>) was passed in for the "Shipping" row — a <div> can't legally sit
// inside a <p>, which is exactly the hydration warning you saw. Rendering
// the label in a plain <Box> (a <div>) instead fixes it for both plain
// string labels and label nodes that contain other elements.
function Row({ label, value, fg, accent }) {
  return (
    <Stack direction="row" alignItems="flex-start" justifyContent="space-between" gap={1}>
      <Box sx={{ fontSize: 13, color: fg.secondary }}>{label}</Box>
      <Typography sx={{ fontSize: 13, fontWeight: 700, color: accent ?? fg.primary, flexShrink: 0, whiteSpace: "nowrap" }}>
        {value}
      </Typography>
    </Stack>
  );
}

export default Row;
