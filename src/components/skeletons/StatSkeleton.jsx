import { Box, Stack } from "@mui/material";
import { useColor } from "@/contexts/color";
import { radius } from "@/lib/theme";
import Bone from "./Bone";

/** Dashboard KPI card / panel placeholder. */
export default function StatSkeleton({ height = 118 }) {
  const { bg, border } = useColor();
  return (
    <Box sx={{ p: 2.5, minHeight: height, borderRadius: radius[8], backgroundColor: bg.tertiary, border: `1px solid ${border.primary}` }}>
      <Stack direction="row" justifyContent="space-between"><Bone h={13} w="45%" /><Bone h={36} w={36} r={radius[4]} /></Stack>
      <Bone h={30} w="55%" sx={{ mt: 2 }} /><Bone h={12} w="35%" sx={{ mt: 1.5 }} />
    </Box>
  );
}
