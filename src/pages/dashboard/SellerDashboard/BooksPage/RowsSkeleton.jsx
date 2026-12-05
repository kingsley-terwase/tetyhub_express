import { Box, Stack } from "@mui/material";
import { Bone } from "@/components/skeletons";
import { radiusTokens } from "@/lib/theme";
import { GRID } from "./grid";

/** Skeleton rows with the footprint of the books list. */
export default function RowsSkeleton({ rows = 4, border, bg }) {
  return (
    <Box sx={{ border: `1px solid ${border.primary}`, borderRadius: radiusTokens.md, backgroundColor: bg.secondary, overflow: "hidden" }}>
      {Array.from({ length: rows }).map((_, i) => (
        <Box key={i} sx={{ display: "grid", gridTemplateColumns: GRID, alignItems: "center", gap: 1.5, px: 2, py: 1.5, borderTop: i ? `1px solid ${border.primary}` : 0 }}>
          <Bone h="auto" r={6} sx={{ aspectRatio: "2 / 3" }} />
          <Stack gap={1}><Bone h={14} w="65%" /><Bone h={11} w="40%" /></Stack>
          <Bone h={22} w={70} r={999} sx={{ display: { xs: "none", md: "block" } }} />
          <Bone h={14} w="60%" sx={{ display: { xs: "none", md: "block" } }} />
          <Bone h={14} w="55%" sx={{ display: { xs: "none", md: "block" } }} />
          <Bone h={14} w="50%" sx={{ display: { xs: "none", md: "block" } }} />
          <Bone h={34} w="100%" sx={{ display: { xs: "none", md: "block" } }} />
        </Box>
      ))}
    </Box>
  );
}
