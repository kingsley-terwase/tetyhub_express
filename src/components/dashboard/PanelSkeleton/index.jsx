import { Skeleton } from "@mui/material";
import { radius } from "@/lib/theme";

/* ───────────────────────────── Skeletons ───────────────────────────── */

function PanelSkeleton({ height = 220 }) {
  return <Skeleton variant="rounded" height={height} sx={{ borderRadius: radius[8] }} />;
}

export default PanelSkeleton;
