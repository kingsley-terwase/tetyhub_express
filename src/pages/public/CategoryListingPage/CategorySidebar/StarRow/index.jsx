// @ts-nocheck
import { Stack } from "@mui/material";
import { Star16Filled } from "@fluentui/react-icons";
import { palette } from "@/lib/theme";

function StarRow({ count }) {
  return (
    <Stack direction="row" gap={0.1}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star16Filled
          key={i}
          style={{ fontSize: 13, color: i < count ? palette.warning : "#d1d5db" }}
        />
      ))}
    </Stack>
  );
}

export default StarRow;
