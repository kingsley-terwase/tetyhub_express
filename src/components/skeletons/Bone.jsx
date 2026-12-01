import { Box } from "@mui/material";
import { radius } from "@/lib/theme";

/** The atom of every skeleton: a shimmering placeholder block. */
export default function Bone({ w = "100%", h = 16, r = radius[3], sx, ...rest }) {
  return <Box className="th-bone" aria-hidden {...rest} sx={{ width: w, height: h, borderRadius: r, flexShrink: 0, ...sx }} />;
}
