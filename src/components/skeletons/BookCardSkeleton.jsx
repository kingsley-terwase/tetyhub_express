import { Box, Stack } from "@mui/material";
import { useColor } from "@/contexts/color";
import { radius } from "@/lib/theme";
import Bone from "./Bone";

/** Placeholder with the footprint of <BookCard />. */
export default function BookCardSkeleton() {
  const { bg, border } = useColor();
  return (
    <Box sx={{ overflow: "hidden", borderRadius: radius[6], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}` }}>
      <Box sx={{ p: 2.2, pb: 1.5 }}><Bone h="auto" r={8} sx={{ aspectRatio: "2 / 3", maxWidth: 190, mx: "auto" }} /></Box>
      <Stack gap={1} sx={{ p: 1.75, pt: 1.25 }}>
        <Bone h={11} w="35%" /><Bone h={15} /><Bone h={15} w="70%" /><Bone h={12} w="50%" />
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ pt: 1.5 }}><Bone h={22} w="28%" /><Bone h={30} w="30%" r={radius.full} /></Stack>
      </Stack>
    </Box>
  );
}
