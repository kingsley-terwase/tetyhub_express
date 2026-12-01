import { Box, Stack } from "@mui/material";
import { Container } from "@/components/brand";
import Bone from "./Bone";

/** Product / service detail placeholder: gallery + buy box. */
export default function DetailSkeleton() {
  return (
    <Container sx={{ maxWidth: 1300, py: 4 }}>
      <Bone h={14} w={260} sx={{ mb: 3 }} />
      <Box sx={{ display: "grid", gap: 4, gridTemplateColumns: { xs: "1fr", lg: "1.1fr 1fr" } }}>
        <Bone h="auto" r={16} sx={{ aspectRatio: "4 / 3" }} />
        <Stack gap={2}>
          <Bone h={34} /><Bone h={34} w="70%" /><Bone h={16} w="40%" />
          <Bone h={44} w="35%" sx={{ mt: 1 }} /><Bone h={14} /><Bone h={14} /><Bone h={14} w="80%" />
          <Stack direction="row" gap={1.5} sx={{ mt: 2 }}><Bone h={52} w="60%" r={99} /><Bone h={52} w="25%" r={99} /></Stack>
        </Stack>
      </Box>
    </Container>
  );
}
