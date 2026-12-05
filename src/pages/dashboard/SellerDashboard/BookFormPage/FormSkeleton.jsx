import { Box, Stack } from "@mui/material";
import { Bone } from "@/components/skeletons";

export default function FormSkeleton() {
  return (
    <Box sx={{ display: "grid", gap: 2.4, gridTemplateColumns: { xs: "1fr", lg: "1fr 320px" } }}>
      <Stack gap={2}><Bone h={110} r={12} /><Bone h={90} r={12} /><Bone h={46} r={8} /><Bone h={46} r={8} /><Bone h={140} r={8} /></Stack>
      <Stack gap={2}><Bone h={330} r={12} /><Bone h={110} r={12} /></Stack>
    </Box>
  );
}
