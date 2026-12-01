import { Box, Stack } from "@mui/material";
import { useColor } from "@/contexts/color";
import { radius } from "@/lib/theme";
import Bone from "./Bone";

/** Placeholder with the footprint of <ServiceCard />. */
export default function ServiceCardSkeleton({ width }) {
  const { bg, border } = useColor();
  return (
    <Box sx={{ width, overflow: "hidden", borderRadius: radius[6], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}` }}>
      <Bone h="auto" r={0} sx={{ aspectRatio: "4 / 3" }} />
      <Stack gap={1} sx={{ p: 1.75 }}>
        <Bone h={12} w="40%" /><Bone h={16} /><Bone h={16} w="75%" />
        <Bone h={12} w="55%" />
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ pt: 1.5 }}>
          <Bone h={24} w="30%" /><Bone h={32} w="28%" r={radius.full} />
        </Stack>
      </Stack>
    </Box>
  );
}
