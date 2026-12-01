import { Box, Stack } from "@mui/material";
import { useColor } from "@/contexts/color";
import { radius } from "@/lib/theme";
import Bone from "./Bone";

/** Placeholder with the exact footprint of <ProductCard />. */
export default function ProductCardSkeleton({ width }) {
  const { bg, border } = useColor();
  return (
    <Box sx={{ width, overflow: "hidden", borderRadius: radius[6], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}` }}>
      <Bone h="auto" r={0} sx={{ aspectRatio: "1 / 1" }} />
      <Stack gap={1} sx={{ p: 1.5, pb: 2 }}>
        <Bone h={14} /><Bone h={14} w="70%" />
        <Bone h={22} w="45%" sx={{ mt: 0.5 }} />
        <Bone h={12} w="35%" />
      </Stack>
    </Box>
  );
}
