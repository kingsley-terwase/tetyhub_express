import { Stack, Typography } from "@mui/material";
import { Star24Filled } from "@fluentui/react-icons";
import { palette } from "@/lib/theme";
import { useColor } from "@/contexts/color";

/** Compact rating: ★ 4.6 (812). Renders nothing when there are no ratings. */
export default function Stars({ value = 0, count = 0, size = 14 }) {
  const { fg } = useColor();
  if (!value) return null;
  return (
    <Stack direction="row" alignItems="center" gap={0.5}>
      <Star24Filled style={{ fontSize: size, color: palette.accent }} />
      <Typography sx={{ fontSize: size - 1, fontWeight: 800, color: fg.primary }}>{Number(value).toFixed(1)}</Typography>
      {count > 0 && <Typography sx={{ fontSize: size - 2, color: fg.tertiary }}>({count})</Typography>}
    </Stack>
  );
}
