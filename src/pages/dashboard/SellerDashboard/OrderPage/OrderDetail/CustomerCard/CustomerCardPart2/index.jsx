import { Stack, Chip } from "@mui/material";
import { WarningRegular, CartRegular } from "@fluentui/react-icons";
import { palette } from "@/lib/theme";

export default function CustomerCardPart2({ bg, c, fg }) {
  return (
    <Stack direction="row" gap={1} mb={1.5}>
      <Chip
        icon={<WarningRegular fontSize={12} color={palette.danger} />}
        label="Add to Blacklist"
        size="small"
        variant="outlined"
        sx={{
          borderColor: palette.danger,
          color: palette.danger,
          fontSize: 11,
          height: 24,
        }}
      />
      <Chip
        icon={<CartRegular fontSize={12} />}
        label={`${c.orders} Orders`}
        size="small"
        sx={{
          bgcolor: bg.tertiary,
          color: fg.secondary,
          fontSize: 11,
          height: 24,
        }}
      />
    </Stack>
  );
}
