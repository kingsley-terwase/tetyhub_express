import { Stack } from "@mui/material";
import { Star24Filled } from "@fluentui/react-icons";

import { palette } from "@/lib/theme";
// @ts-ignore
export default function StarRow({ rating, size = 16 }) {
  return (
    <Stack direction="row" gap={0.2}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star24Filled
          key={i}
          style={{ fontSize: size, color: i < rating ? palette.warning : "#d1d5db" }}
        />
      ))}
    </Stack>
  );
}
