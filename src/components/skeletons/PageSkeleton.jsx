import { Box, Stack } from "@mui/material";
import { Container } from "@/components/brand";
import Bone from "./Bone";
import GridSkeleton from "./GridSkeleton";

/** Whole-page placeholder: title block + a grid. Used while a route's data loads. */
export default function PageSkeleton({ kind = "product", count = 8 }) {
  return (
    <Container sx={{ maxWidth: 1400, py: 4 }}>
      <Stack gap={1.5} sx={{ mb: 4 }}>
        <Bone h={14} w={180} /><Bone h={36} w="40%" /><Bone h={14} w="55%" />
      </Stack>
      <Box><GridSkeleton kind={kind} count={count} /></Box>
    </Container>
  );
}
